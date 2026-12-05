import { GitHubActivity } from "@/components/landing/github-activity";
import { SectionHeading } from "@/components/shared/section-heading";
import { CodeXml } from "@/components/shared/site-icons";
import { githubSectionConfig } from "@/config/github";
import { siteConfig } from "@/config/site";
import { fetchGithubData } from "@/lib/github/github";
import { buildActivityCalendar } from "@/lib/github/github-activity";

function GitHubHeading() {
  const username = siteConfig.personal.githubUsername;
  return (
    <div className="relative">
      <SectionHeading icon={CodeXml}>{githubSectionConfig.title}</SectionHeading>
      <a
        href={`https://github.com/${username}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-6 top-1/2 -translate-y-1/2 rounded-sm font-mono text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      >
        @{username}
        <span className="sr-only"> on GitHub (opens in a new tab)</span>
      </a>
    </div>
  );
}

export async function GitHubSection() {
  let calendar: ReturnType<typeof buildActivityCalendar> = null;
  let failed = false;
  try {
    const contributions = await fetchGithubData(siteConfig.personal.githubUsername);
    calendar = buildActivityCalendar(contributions, githubSectionConfig.minWeeks);
  } catch (error) {
    console.error("GitHub contributions unavailable.", error);
    failed = true;
  }

  return (
    <section className="cv-auto">
      <GitHubHeading />
      {calendar ? (
        <div className="px-2 pt-2">
          <GitHubActivity key={calendar.end} calendar={calendar} />
        </div>
      ) : (
        <p className="px-6 pt-4 text-center font-mono text-xs text-muted-foreground">
          {failed ? githubSectionConfig.unavailable : githubSectionConfig.empty}
        </p>
      )}
    </section>
  );
}
