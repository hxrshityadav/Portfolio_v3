# Harshit Yadav — Portfolio

My personal site: projects, writing and resume.

**Live:** [harshityadav.dev](https://harshityadav.dev)

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 and Motion. Deployed on Vercel.

The design is adapted from [Aditya Ojha's open-source portfolio](https://github.com/AdityaKodez/adityaojha) (MIT). The original copyright notice is kept in [LICENSE](LICENSE).

---

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Intro, Work, Socials, Stack, About, GitHub activity (needs `GITHUB_TOKEN`) |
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
git clone https://github.com/hxrshityadav/Portfolio_V2.git
cd Portfolio_V2
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

None are required. Copy `.env.example` to `.env.local` to turn on:

| Variable | Turns on |
| --- | --- |
| `GITHUB_TOKEN` | The GitHub section on the home page |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification tag |

### Scripts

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
| Projects and case studies | `config/projects.ts` |
| Resume | `config/resume.ts` |
| Navigation | `config/navigation.ts` |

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

### Update the resume

Either replace the file in Google Drive (same file ID, shared as "Anyone with the link"), or put the PDF at `public/resume.pdf`. When that file exists the site serves it directly instead of the Drive file.

---

## Deploy

Push to the branch Vercel deploys from. Vercel detects Next.js; no build settings are needed. Add `GITHUB_TOKEN` under Project → Settings → Environment Variables to show the GitHub section.

---

## License

MIT. See [LICENSE](LICENSE).
