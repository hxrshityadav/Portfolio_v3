"use client";

import Image from "next/image";
import Link from "next/link";
import { Code2, Database } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useRef, useState, type ComponentType } from "react";
import { FaJava, FaReact } from "react-icons/fa";
import { SiJavascript, SiNextdotjs, SiPostgresql, SiSpringboot, SiTailwindcss } from "react-icons/si";
import { SectionHeading } from "@/components/shared/section-heading";
import { MotionProvider } from "@/components/shared/motion-provider";
import { ArrowUpRight, CodeXml, FolderOpen } from "@/components/shared/site-icons";
import { skillsConfig } from "@/config/skills";
import type { Project, SkillIcon } from "@/config/types";
import { trackEvent } from "@/lib/analytics";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { HeroFluidDither } from "./hero-fluid-dither";

export type HomeProjectItem = Pick<Project, "id" | "title" | "description" | "image" | "imageAlt" | "liveUrl" | "card" | "status">;

const stackIcons: Partial<Record<SkillIcon, ComponentType<{ className?: string; "aria-hidden"?: boolean }>>> = {
  javascript: SiJavascript,
  react: FaReact,
  tailwind: SiTailwindcss,
  java: FaJava,
  "spring-boot": SiSpringboot,
  supabase: Database,
  postgresql: SiPostgresql,
  nextjs: SiNextdotjs,
};

const imageSizes = "(min-width: 768px) 290px, (min-width: 640px) 43vw, 85vw";
const previewFrameClass = "relative aspect-[7/5] overflow-hidden rounded-2xl border bg-muted/35 dark:bg-card/25";

const badgeColors = {
  Live: "bg-success",
  Building: "bg-amber-500",
  Upcoming: "bg-muted-foreground/60",
};

function ProjectBadge({ label }: { label: keyof typeof badgeColors }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border bg-muted/40 px-2 py-0.5 font-mono text-[11px] leading-4 text-muted-foreground">
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", badgeColors[label])} />
      {label}
    </span>
  );
}

function ProjectCard({ project }: { project: HomeProjectItem }) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);
  const [keyboardFocused, setKeyboardFocused] = useState(false);
  const reduceMotion = useReducedMotion();
  const title = project.card?.title ?? project.title;
  const href = project.liveUrl ?? `/project/${project.id}`;
  const external = Boolean(project.liveUrl);
  const building = project.status === "building";
  const showLive = external && (!building || project.card?.showLiveBadge);
  const lightImage = project.card?.lightImage;
  const wavePalette = project.card?.hoverWavePalette;
  const showWave = wavePalette && (hovered || keyboardFocused);

  return (
    <Link
      ref={linkRef}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => setKeyboardFocused(event.currentTarget.matches(":focus-visible"))}
      onBlur={() => setKeyboardFocused(false)}
      onClick={() => trackEvent("project_clicked", {
        project_id: project.id,
        project_title: project.title,
        target_type: external ? "external_url" : "case_study",
        url: href,
      })}
      aria-label={`View Project: ${title}${external ? " (opens in a new tab)" : ""}`}
      className="group flex h-full flex-col rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <div className={cn(previewFrameClass, "transition-colors group-hover:border-foreground/25")}>
        <AnimatePresence>
          {showWave && (
            <m.div
              className="pointer-events-none absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.24, ease: MOTION_EASE }}
            >
              <HeroFluidDither
                colorStops={wavePalette}
                fillBackground
                logoCutout={false}
                pointerTarget={linkRef}
                className="size-full opacity-60 [image-rendering:pixelated] dark:opacity-100"
              />
            </m.div>
          )}
        </AnimatePresence>
        <div className={cn(
          "absolute inset-x-[7.5%] top-[22%] -bottom-px overflow-hidden rounded-t-[10px] border border-b-0 bg-background motion-safe:transition-transform motion-safe:duration-300",
          showWave && "motion-safe:translate-y-[9%]",
        )}>
          {lightImage && (
            <Image src={lightImage} alt={project.imageAlt} fill sizes={imageSizes} className="object-cover dark:hidden" />
          )}
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes={imageSizes}
            className={cn("object-cover", lightImage && "hidden dark:block")}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-0.5 pt-4">
        <div className="flex items-start justify-between gap-2.5">
          <h3 className="text-[15px] leading-5 font-semibold tracking-tight text-foreground group-hover:text-primary">
            {title}
          </h3>
          {(building || showLive) && (
            <ProjectBadge label={showLive ? "Live" : "Building"} />
          )}
        </div>
        <p className="mt-2 line-clamp-2 font-mono text-[13px] leading-5 text-muted-foreground sm:min-h-10">
          {project.description}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-3">
          <ul className="flex flex-wrap items-center gap-2 text-muted-foreground" aria-label="Technologies">
            {project.card?.stack.map((skill) => {
              const Icon = stackIcons[skill] ?? Code2;
              const label = skillsConfig.find((item) => item.icon === skill)?.name ?? skill;
              return (
                <li key={skill} title={label}>
                  <Icon aria-hidden className="size-4" />
                  <span className="sr-only">{label}</span>
                </li>
              );
            })}
          </ul>
          <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-muted-foreground group-hover:text-foreground">
            View Project <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function HomeProjectExplorer({
  projects,
  title,
  upcomingTitle,
}: {
  projects: HomeProjectItem[];
  title: string;
  upcomingTitle?: string | null;
}) {
  return (
    <section aria-labelledby="home-projects-heading">
      <SectionHeading icon={FolderOpen} id="home-projects-heading">{title}</SectionHeading>
      <MotionProvider>
        <ul className="grid gap-y-8 px-6 pt-4 sm:grid-cols-2 sm:gap-x-10">
          {projects.map((project) => (
            <li key={project.id} className="min-w-0">
              <ProjectCard project={project} />
            </li>
          ))}
          {upcomingTitle && (
            <li className="min-w-0">
              <div className={previewFrameClass} aria-hidden="true">
                <div className="absolute inset-x-[7.5%] top-[22%] -bottom-px grid place-items-center rounded-t-[10px] border border-b-0 border-dashed bg-background/60">
                  <CodeXml className="size-8 text-muted-foreground/70" />
                </div>
              </div>
              <div className="flex items-start justify-between gap-2.5 px-0.5 pt-4">
                <h3 className="text-[15px] leading-5 font-semibold tracking-tight text-foreground">
                  {upcomingTitle}
                </h3>
                <ProjectBadge label="Upcoming" />
              </div>
            </li>
          )}
        </ul>
      </MotionProvider>
    </section>
  );
}
