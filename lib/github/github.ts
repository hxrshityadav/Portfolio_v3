import "server-only";

const GITHUB_GRAPHQL_API = "https://api.github.com/graphql";

const QUERY = `
  query($username: String!, $after: String, $includeCalendar: Boolean!) {
    user(login: $username) {
      contributionsCollection {
        contributionCalendar @include(if: $includeCalendar) {
          weeks {
            contributionDays {
              contributionCount
              date
            }
          }
        }
        repositoryContributions(first: 100, after: $after) {
          nodes {
            occurredAt
            isRestricted
            repository {
              name
              nameWithOwner
              stargazerCount
              visibility
              isFork
            }
          }
          pageInfo {
            hasNextPage
            endCursor
          }
        }
      }
    }
  }
`;

export type NewRepository = {
  name: string;
  stars: number;
};

export type Contribution = {
  date: string;
  count: number;
  newRepositories?: NewRepository[];
};

type RepositoryContribution = {
  occurredAt: string;
  isRestricted: boolean;
  repository: {
    name: string;
    nameWithOwner: string;
    stargazerCount: number;
    visibility: string;
    isFork: boolean;
  };
};

type ContributionsCollection = {
  contributionCalendar?: {
    weeks: {
      contributionDays: {
        date: string;
        contributionCount: number;
      }[];
    }[];
  };
  repositoryContributions?: {
    nodes: (RepositoryContribution | null)[] | null;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
  } | null;
};

type GitHubGraphQLResponse = {
  errors?: unknown[];
  data?: {
    user?: {
      contributionsCollection?: ContributionsCollection;
    } | null;
  };
};

async function fetchContributionsPage(
  username: string,
  token: string,
  after: string | null = null,
) {
  try {
    const response = await fetch(GITHUB_GRAPHQL_API, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: QUERY,
        // GitHub defaults to the last year through now. Keep the body stable
        // so each render reuses the same cache entry instead of timestamping it.
        variables: { username, after, includeCalendar: after === null },
      }),
      cache: "force-cache",
      // Match analytics freshness instead of regenerating the homepage each minute.
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      console.error("GitHub API request failed:", response.status);
      return null;
    }

    const json: GitHubGraphQLResponse = await response.json();

    if (json.errors?.length) {
      console.error("GitHub API returned GraphQL errors.");
    }

    return json.data?.user?.contributionsCollection ?? null;
  } catch (error) {
    console.error("GitHub API request failed.", error);
    return null;
  }
}

const PUBLIC_CACHE = { revalidate: 3600 } as const;

/**
 * Token-free source: GitHub's public contribution calendar (the same HTML
 * github.com renders on a profile) for daily counts, plus the public REST API
 * for repositories the user created in that window. Only public data is used,
 * and private contributions count only if the user shows them on their profile.
 */
async function fetchPublicContributions(username: string): Promise<Contribution[]> {
  const user = encodeURIComponent(username);
  const [calendarResponse, reposResponse] = await Promise.all([
    fetch(`https://github.com/users/${user}/contributions`, {
      next: PUBLIC_CACHE,
      signal: AbortSignal.timeout(8000),
      headers: { Accept: "text/html" },
    }),
    fetch(`https://api.github.com/users/${user}/repos?type=owner&sort=created&per_page=100`, {
      next: PUBLIC_CACHE,
      signal: AbortSignal.timeout(8000),
      headers: { Accept: "application/vnd.github+json" },
    }).catch(() => null),
  ]);

  if (!calendarResponse.ok) {
    throw new Error(`GitHub contribution calendar returned ${calendarResponse.status}`);
  }
  const html = await calendarResponse.text();

  // Each day is a <td data-date id=...>; its count lives in a <tool-tip for=id>.
  const counts = new Map<string, number>();
  for (const match of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g)) {
    const count = match[2].match(/([\d,]+) contributions?/)?.[1];
    counts.set(match[1], count ? Number(count.replaceAll(",", "")) : 0);
  }
  const days: Contribution[] = [];
  for (const match of html.matchAll(/<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g)) {
    const id = match[0].match(/id="([^"]+)"/)?.[1];
    days.push({ date: match[1], count: (id && counts.get(id)) || 0 });
  }
  if (days.length === 0) {
    throw new Error("GitHub contribution calendar could not be parsed");
  }
  days.sort((a, b) => a.date.localeCompare(b.date));

  // Repository creation markers. If the REST API is rate-limited, the graph
  // still renders, just without "New repo" markers.
  if (reposResponse?.ok) {
    const repos = (await reposResponse.json()) as Array<{
      name: string;
      fork: boolean;
      private: boolean;
      created_at: string;
      stargazers_count: number;
    }>;
    const byDate = new Map(days.map((day) => [day.date, day]));
    for (const repo of repos) {
      if (repo.fork || repo.private) continue;
      const day = byDate.get(repo.created_at.slice(0, 10));
      if (!day) continue;
      day.newRepositories = [
        ...(day.newRepositories ?? []),
        { name: repo.name, stars: repo.stargazers_count },
      ].sort((a, b) => a.name.localeCompare(b.name));
    }
  }

  return days;
}

/**
 * Daily contributions for about the last year. Uses the GraphQL API when
 * GITHUB_TOKEN is set (server-side only), otherwise public profile data.
 */
export async function fetchGithubData(username: string): Promise<Contribution[]> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return fetchPublicContributions(username);
  }

  const firstPage = await fetchContributionsPage(username, token);
  const weeks = firstPage?.contributionCalendar?.weeks;
  if (!firstPage || !weeks?.length) return [];

  const repositoriesByDate = new Map<string, Map<string, NewRepository>>();
  const cursors = new Set<string>();
  let repositories = firstPage.repositoryContributions;

  while (repositories) {
    for (const contribution of repositories.nodes ?? []) {
      const repository = contribution?.repository;
      if (
        contribution?.isRestricted !== false ||
        repository?.visibility !== "PUBLIC" ||
        repository.isFork !== false ||
        !repository.name ||
        !Number.isSafeInteger(repository.stargazerCount) ||
        repository.stargazerCount < 0
      ) {
        continue;
      }

      const timestamp = Date.parse(contribution.occurredAt);
      if (!Number.isFinite(timestamp)) {
        console.error("GitHub returned an invalid repository contribution date.");
        continue;
      }

      const date = new Date(timestamp).toISOString().slice(0, 10);
      const entry: NewRepository = {
        name: repository.name,
        stars: repository.stargazerCount,
      };
      const repos = repositoriesByDate.get(date);
      if (repos) {
        repos.set(repository.nameWithOwner, entry);
      } else {
        repositoriesByDate.set(
          date,
          new Map([[repository.nameWithOwner, entry]]),
        );
      }
    }

    const { hasNextPage, endCursor } = repositories.pageInfo;
    if (!hasNextPage) break;
    if (!endCursor || cursors.has(endCursor)) {
      console.error("GitHub returned an invalid repository contribution cursor.");
      break;
    }
    cursors.add(endCursor);
    repositories = (await fetchContributionsPage(username, token, endCursor))
      ?.repositoryContributions;
  }

  return weeks.flatMap((week) =>
    week.contributionDays.map((day) => {
      const repos = repositoriesByDate.get(day.date);
      return {
        date: day.date,
        count: day.contributionCount,
        ...(repos && {
          newRepositories: [...repos.values()].sort((a, b) =>
            a.name.localeCompare(b.name),
          ),
        }),
      };
    }),
  );
}
