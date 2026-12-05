import type { Project } from "@/config/types";

export const projectsSectionConfig = {
  title: "Projects",
  upcomingTitle: "Next Project",
  liveButtonLabel: "Live site",
  sourceButtonLabel: "Source code",
};

/**
 * Every project on the site comes from this list: the Projects section on the
 * home page, /projects, and each /project/[id] case study (`content`,
 * written in Markdown). Descriptions follow each repository's README.
 */
export const projectsConfig: Project[] = [
  {
    id: "resumate",
    title: "ResuMate",
    tagline: "AI resume builder",
    description:
      "Generates, tailors and ATS-checks resumes with AI, with a React front end and a Spring Boot API.",
    content: `ResuMate helps people write a resume and fit it to a specific job. It generates a resume from the facts a candidate gives it, improves single sections, tailors an existing resume to a job description, and runs an ATS-style check.

## What it does

- **Generate** a resume from a plain-text description of your background.
- **Improve** one section at a time: summary, experience or projects.
- **Target** an existing resume at a job description and role.
- **ATS check** a resume, optionally against a job description.
- **Import** a PDF, PNG or JPEG: embedded PDF text is extracted, and scanned files go through Tesseract OCR.
- **Export** to PDF, DOCX or Markdown, with resume templates.

## How it's built

- **Front end:** React 19 with Vite.
- **API:** Java 21 and Spring Boot 3.5.
- **Auth and storage:** verified Supabase JWTs, with each user's resumes stored under their own account in PostgreSQL.
- **Quotas:** daily limits kept atomically in Redis.
- **AI providers:** Gemini first, with Groq, OpenRouter and Cohere adapters as fallbacks. Each provider has its own timeouts, retries and circuit breaker, and output is typed and validated.

When every provider is down, the API returns an error. It never makes up a sample resume.`,
    image: "/projects/resumate-dark.png",
    imageAlt: "ResuMate home page: Build your best resume",
    imageTone: "dark",
    card: {
      title: "ResuMate: AI Resume Builder",
      lightImage: "/projects/resumate-light.png",
      showLiveBadge: true,
      hoverWavePalette: [
        [66, 28, 19], [147, 49, 23], [239, 94, 42], [255, 180, 97], [255, 222, 163],
      ],
      stack: ["javascript", "react", "tailwind", "java", "spring-boot", "supabase"],
    },
    liveUrl: "https://resumate.harshityadav.dev",
    githubUrl: "https://github.com/hxrshityadav/ResuMate",
    tags: ["React", "Spring Boot", "Java", "Supabase", "Redis", "AI"],
    year: 2026,
    status: "building",
    category: "AI",
    order: 1,
    enabled: true,
  },
  {
    id: "snipr",
    title: "Snipr",
    tagline: "URL shortener with analytics",
    description:
      "Shortens links, makes QR codes and tracks clicks, on a Spring Boot API with JWT auth.",
    content: `Snipr is a full-stack URL shortener and link manager.

## What it does

- Shortens long URLs, with optional custom aliases.
- Generates a QR code for any link.
- Redirects with HTTP 302 and records each click.
- Shows click counts and device data on an analytics dashboard, over a chosen date range.
- Offers Free, Pro and Business plans, with Razorpay payments and webhooks.
- Supports multiple languages through i18next.

## How it's built

- **Front end:** React 18 with Vite, Tailwind CSS, React Router, React Query, Framer Motion, and Chart.js / Recharts for charts.
- **API:** Spring Boot 3 on Java 17, with Spring Security, stateless JWT auth and BCrypt password hashing.
- **Data:** Spring Data JPA / Hibernate on PostgreSQL (MySQL also works).
- **Infrastructure:** Docker and Docker Compose. The API runs on Heroku and the front end on Vercel.`,
    image: "/projects/snipr-dark.png",
    imageAlt: "Snipr home page: Shorten links. Track clicks.",
    imageTone: "dark",
    card: {
      title: "Snipr: URL Shortener",
      lightImage: "/projects/snipr-light.png",
      hoverWavePalette: [
        [24, 42, 87], [36, 77, 180], [70, 139, 247], [153, 208, 255], [125, 239, 242],
      ],
      stack: ["javascript", "react", "tailwind", "java", "spring-boot", "postgresql"],
    },
    liveUrl: "https://snipr.harshityadav.dev",
    githubUrl: "https://github.com/hxrshityadav/URL_Shortener",
    tags: ["React", "Spring Boot", "Java", "PostgreSQL", "JWT"],
    year: 2026,
    status: "shipped",
    category: "Full stack",
    order: 2,
    enabled: true,
  },
  {
    id: "reel-finisher",
    title: "Reel Finisher",
    tagline: "Media tools that run in the browser",
    description:
      "30 free photo, video and audio tools that process files on your device. Nothing is uploaded.",
    content: `Reel Finisher is a set of free photo, video and audio tools that run entirely in the browser. Files are processed on the device with WebCodecs, canvas and Web Workers, so nothing is uploaded, no account is needed and exports have no watermark.

## What it does

- **Photo:** compress, convert and resize images, HEIC to JPG, background removal, passport photos.
- **Video:** compress (including to a target size), trim, convert to MP4, remove audio, video to GIF, text to video, image to video.
- **Audio:** convert, extract, cut, boost volume, audio to video, text to speech, PDF to audio, noise removal, vocal and music removal.
- **AI:** transcription, video translation, dubbing and lecture-to-notes, using local models (Whisper, SpeechT5, U²-Net-p, RNNoise). Models download only after the visitor agrees.

A Command Center lets you pin tools and come back to recent ones.

## How it's built

- Next.js and React, with a single tool catalog as the source of truth.
- WebCodecs, canvas and Web Workers for on-device processing.
- Zod for validation.`,
    image: "/projects/reel-finisher.png",
    imageAlt: "Reel Finisher home page",
    imageTone: "dark",
    card: {
      hoverWavePalette: [
        [18, 49, 56], [28, 104, 116], [55, 195, 182], [153, 244, 218], [195, 169, 251],
      ],
      stack: ["javascript", "react", "nextjs"],
    },
    liveUrl: "https://ai-native-editor.vercel.app",
    githubUrl: "https://github.com/hxrshityadav/AI_Native_Editor",
    tags: ["Next.js", "JavaScript", "WebCodecs", "Web Workers", "AI"],
    year: 2026,
    status: "building",
    category: "Developer tools",
    order: 3,
    enabled: true,
  },
];
