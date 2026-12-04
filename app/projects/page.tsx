import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Footer } from "@/components/landing/footer";
import { ArrowDoodle, CodeDoodle } from "@/components/shared/doodles";
import { JsonLd, PageIntro, breadcrumb } from "@/components/shared/page-intro";
import { PaperFrame } from "@/components/shared/paper-frame";
import { projectsConfig, projectsSectionConfig } from "@/config/projects";
import { siteConfig } from "@/config/site";
import type { Project } from "@/config/types";
import { cn } from "@/lib/utils";

const PAGE_URL = `${siteConfig.meta.url}/projects`;
const DESCRIPTION =
  "Full-stack apps I've designed, built and shipped, with the stack behind each one and links to the code.";

export const metadata: Metadata = {
  title: "Projects",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Projects — Harshit Yadav",
    description: DESCRIPTION,
    siteName: siteConfig.meta.shortTitle,
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects — Harshit Yadav",
    description: DESCRIPTION,
    creator: siteConfig.meta.twitterCreator,
  },
};

const STATUS_LABEL: Record<Project["status"], string> = {
  building: "Building",
  new: "New",
  shipped: "Shipped",
};

const pill =
  "group inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function ProjectCard({ project, priority }: { project: Project; priority: boolean }) {
  return (
    <li className="flex flex-col border-b border-dashed px-6 py-6 last:border-b-0 sm:border-r sm:[&:nth-child(2n)]:border-r-0 sm:[&:nth-last-child(-n+2):nth-child(odd)]:border-b-0">
      <Link
        href={`/project/${project.id}`}
        className="group block rounded-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        aria-label={`${project.title} case study`}
      >
        <PaperFrame className="aspect-[16/10] w-full">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(min-width: 768px) 340px, 100vw"
            className={cn(
              "object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.02]",
              project.imageTone === "light" && "dark:[filter:invert(0.9)_hue-rotate(180deg)]",
            )}
            priority={priority}
          />
        </PaperFrame>
      </Link>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h2 className="text-[15px] font-semibold text-foreground">
          <Link
            href={`/project/${project.id}`}
            className="rounded-sm hover:text-primary focus-visible:text-primary focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </h2>
        <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
          {STATUS_LABEL[project.status]} · {project.year}
        </span>
      </div>
      <p className="text-sm text-muted-foreground">{project.tagline}</p>
      <p className="mt-2 text-sm leading-6 text-foreground/90 text-pretty">{project.description}</p>

      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md border border-dashed px-2 py-0.5 text-xs text-muted-foreground"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
        <Link
          href={`/project/${project.id}`}
          className={cn(pill, "bg-foreground text-background hover:bg-foreground/85")}
        >
          Case study
          <ArrowDoodle className="size-4" />
        </Link>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(pill, "bg-secondary text-secondary-foreground hover:bg-secondary/80")}
          >
            {projectsSectionConfig.liveButtonLabel}
            <span className="sr-only"> for {project.title} (opens in a new tab)</span>
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(pill, "bg-secondary text-secondary-foreground hover:bg-secondary/80")}
          >
            <CodeDoodle className="size-4" />
            {projectsSectionConfig.sourceButtonLabel}
            <span className="sr-only"> for {project.title} (opens in a new tab)</span>
          </a>
        )}
      </div>
    </li>
  );
}

export default function ProjectsPage() {
  const projects = projectsConfig
    .filter((project) => project.enabled !== false)
    .sort((a, b) => a.order - b.order);

  return (
    <>
      <main
        id="main-content"
        className="relative flex min-h-dvh flex-col gap-y-4 overflow-x-clip border-x bg-background pt-14"
      >
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              breadcrumb(siteConfig.meta.url, "Projects", PAGE_URL),
              {
                "@type": "CollectionPage",
                "@id": `${PAGE_URL}#webpage`,
                url: PAGE_URL,
                name: "Projects — Harshit Yadav",
                description: DESCRIPTION,
                isPartOf: { "@id": `${siteConfig.meta.url}/#website` },
                about: { "@id": `${siteConfig.meta.url}/#person` },
                mainEntity: {
                  "@type": "ItemList",
                  itemListElement: projects.map((project, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    item: {
                      "@type": "SoftwareSourceCode",
                      name: project.title,
                      description: project.description,
                      url: `${siteConfig.meta.url}/project/${project.id}`,
                      ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
                      keywords: project.tags.join(", "),
                    },
                  })),
                },
              },
            ],
          }}
        />

        <PageIntro label="Projects" sticker="folder" title="Things I've built" description={DESCRIPTION} />

        <section aria-label="All projects" className="border-t border-dashed">
          <ul className="grid grid-cols-1 sm:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} priority={index < 2} />
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
