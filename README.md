# Harshit Yadav — Portfolio

My personal site: projects, writing and resume.

**Live:** [harshityadav.dev](https://harshityadav.dev)

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 and Motion. Deployed on Vercel.

The design and much of the code come from [Aditya Ojha's open-source portfolio](https://github.com/AdityaKodez/adityaojha), used under the MIT License. His copyright notice is kept in [LICENSE](LICENSE), as the license requires.

---

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Intro, Projects, Socials, Stack, Setup, About, GitHub contributions, Bookshelf (hidden until it has books), visitor counter |
| `/projects` | Every project with screenshot, stack and links |
| `/project/[id]` | Case study for one project |
| `/blog` | Posts written for this site plus posts from my Medium feed |
| `/blog/[slug]` | A post, with syntax-highlighted code |
| `/resume` | Resume preview with download and open-in-new-tab |

Also: command palette (`Ctrl/⌘ K`), light and dark themes (`D`), per-page Open Graph images, sitemap, robots, JSON-LD, `llms.txt` and `llms-full.txt`.

---

## Run locally

Requires Node.js 20.9 or later.

```bash
git clone https://github.com/hxrshityadav/Portfolio_v3.git
cd Portfolio_v3
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

None are required. See `.env.example` for details.

| Variable | What it does |
| --- | --- |
| `GITHUB_TOKEN` | Optional. GitHub graph from the GraphQL API instead of public profile data |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `VISITOR_HASH_SALT` | All-time visitor counter |
| `VERCEL_ANALYTICS_TOKEN`, `VERCEL_TEAM_ID` | Visitor counter fallback: all available history from Vercel Web Analytics |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification tag |

## GitHub contributions

The home page graph shows about a year of daily contributions for the `githubUsername` in `config/site-client.ts`, fetched on the server and cached (1 hour, or 15 minutes with a token):

- **No token:** public profile data, the same calendar github.com shows (private contributions are included only if "Private contributions" is on in your GitHub profile settings). "New repo" markers come from your public, non-fork repositories.
- **With `GITHUB_TOKEN`:** the GraphQL API. The token never reaches the browser.

If GitHub can't be reached, the section shows a short notice instead of the graph.

## Visitor counter

The footer pill shows the visitor total, such as "867 visitors".

- **One visitor = one browser.** A random ID is kept in a first-party, HTTP-only cookie (`hy_vid`, 1 year). Redis stores only a salted hash of that ID, so there's no IP address, user agent or fingerprint.
- **Counted once.** A browser reports itself at most once per tab session, and an ID that's already stored is never counted again, so refreshes, navigation and concurrent requests can't inflate it.
- **Filtered.** Only production traffic counts. Bots (by user agent) and requests from other sites are ignored, and one IP can add at most 5 new visitors a day.
- **An estimate.** Clearing cookies, or using another browser or device, counts as a new visitor. Page views and sessions aren't counted; use Vercel Web Analytics for those.
- **Sources.** With Upstash configured, the count is all-time unique visitors from the day Redis was connected. Until then it shows the total visitors across the project's available Vercel Web Analytics history. With neither, the pill just says "Say hi" with no number.

**Set up the all-time count:** Vercel project → Storage (Marketplace) → Upstash for Redis → create a free database and connect it to this project (this adds the URL and token variables). Add `VISITOR_HASH_SALT` with a long random value, then redeploy.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` / `npm run start` | Production build and server |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |
| `npm run knip` | Find unused files, exports and dependencies |
| `npm run projects:icons` | Fetch each project's favicon for the command palette |
| `npm run icons:favicons` | Regenerate the pixel "H" favicons (Python + Pillow) |
| `npm run icons:nav` | Regenerate the Blog and Resume nav stickers (Python) |

---

## Updating content

Almost everything lives in `config/`. Components read from there, so a change in one file shows up everywhere (home page, `/projects`, command palette, sitemap, `llms.txt`).

| To change | Edit |
| --- | --- |
| Name, photo, location, GitHub username | `config/site-client.ts` |
| Hero headline and description | `config/hero.ts` |
| About section, page title, description, SEO keywords | `config/site.ts` |
| Social links | `config/socials.ts` |
| Stack | `config/skills.ts` |
| Setup (desk and software) | `config/setup.ts` |
| Bookshelf | `config/books.ts` |
| Projects and case studies | `config/projects.ts` |
| Resume | `config/resume.ts` |
| Navigation | `config/navigation.ts` |

### Social profile previews

GitHub uses its REST API. X, Instagram, and YouTube use public profile page metadata. Medium uses public metadata and its RSS feed, and Substack uses its publication feed. The homepage and avatar responses revalidate hourly. If a source is unavailable or omits a field, the preview uses the details in `config/socials.ts` and shows the platform icon when its photo is unavailable.

LinkedIn uses the configured details. To add the account’s profile photo, put `linkedin.jpg`, `linkedin.jpeg`, `linkedin.png`, or `linkedin.webp` in `public/socials/`. The local photo is updated with the site files. X follower counts and LinkedIn connection counts are left out because the integrations have no reliable public source for them.

### Add a project

Add an entry to `config/projects.ts` and put its screenshot in `public/projects/`. The `content` field is Markdown and becomes the case study at `/project/<id>`. Then run `npm run projects:icons` to fetch its favicon.

### Publish a blog post

Create `content/blog/<slug>.mdx`:

```md
---
title: "Post title"
description: "One sentence shown in lists and link previews"
date: "2026-12-04"
tags: ["java", "career"]
image: "/blog/cover.png"   # optional, file in public/blog/
isPublished: true
---

Write the post in Markdown. Fenced code blocks are syntax-highlighted.
```

It appears at `/blog/<slug>` with its own preview image. Medium posts show up automatically. A Medium post with the same title as a local post is listed once.

### Update the setup

Edit `config/setup.ts`. Each item has a name, an icon and an optional link; mark affiliate links with `sponsored: true`. Set `enabled: false` to hide the section.

### Add books

The Bookshelf stays hidden until `booksConfig` in `config/books.ts` has a book. Put each book's cover and spine images in `public/images/books/` and add an entry; the file has a full example.

### Update the resume

Either replace the file in Google Drive (same file ID, shared as "Anyone with the link"), or put the PDF at `public/resume.pdf`. When that file exists the site serves it directly instead of the Drive file.

---

## Deploy

Push to the branch Vercel deploys from. Vercel detects Next.js; no build settings are needed. Add `GITHUB_TOKEN` under Project → Settings → Environment Variables to show the GitHub section.

---

## License

MIT. See [LICENSE](LICENSE).
