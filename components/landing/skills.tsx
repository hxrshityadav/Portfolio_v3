import { skillsConfig, skillsSectionConfig } from "@/config/skills";
import type { SkillIcon, SkillItem } from "@/config/types";
import { cn } from "@/lib/utils";
import JSIcon from "@/public/stacks/js";
import NextjsIcon from "@/public/stacks/nextjs";
import ReactIcon from "@/public/stacks/react";
import ShadcnIcon from "@/public/stacks/shadcn";
import TailwindIcon from "@/public/stacks/tailwind";
import TSIcon from "@/public/stacks/ts";
import type { ComponentType } from "react";
import { FaJava } from "react-icons/fa";
import {
  SiDocker,
  SiFirebase,
  SiFramer,
  SiGit,
  SiLinux,
  SiMysql,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiSpringboot,
  SiSqlite,
  SiSupabase,
  SiVercel,
} from "react-icons/si";

type SkillIconComponent = ComponentType<{ size: string; color?: string }>;

/** Brand colours for icons that are not already coloured artwork. */
function brand(Icon: SkillIconComponent, color?: string): SkillIconComponent {
  return function BrandIcon({ size }) {
    return <Icon size={size} color={color} />;
  };
}

const skillIconMap: Record<SkillIcon, SkillIconComponent> = {
  java: brand(FaJava, "#E76F00"),
  javascript: JSIcon,
  typescript: TSIcon,
  python: brand(SiPython, "#3776AB"),
  sql: brand(SiSqlite, "#4479A1"),
  react: ReactIcon,
  nextjs: NextjsIcon,
  tailwind: TailwindIcon,
  shadcn: ShadcnIcon,
  framer: brand(SiFramer),
  "spring-boot": brand(SiSpringboot, "#6DB33F"),
  postgresql: brand(SiPostgresql, "#4169E1"),
  mysql: brand(SiMysql, "#4479A1"),
  supabase: brand(SiSupabase, "#3ECF8E"),
  firebase: brand(SiFirebase, "#FFCA28"),
  git: brand(SiGit, "#F05032"),
  docker: brand(SiDocker, "#2496ED"),
  postman: brand(SiPostman, "#FF6C37"),
  vercel: brand(SiVercel),
  linux: brand(SiLinux),
};

const enabledSkills = skillsConfig
  .filter((skill) => skill.enabled !== false)
  .sort((a, b) => a.order - b.order);

function SkillChip({ skill }: { skill: SkillItem }) {
  const Icon = skillIconMap[skill.icon];

  // Deliberately no hover:/focus-visible: styles here. These chips are labels,
  // not controls: there is nothing to click and nothing to focus (a div with
  // no tabIndex can never receive focus, so a focus ring is unreachable CSS).
  // Styling them like interactive filter chips made users click them, which
  // PostHog then recorded as $dead_click. If these ever become filters or
  // links, restore the affordances along with the handler.
  const chipClasses =
    "no-js-visible inline-flex items-center gap-1.5 rounded-lg border border-dashed px-3 py-1 text-sm text-muted-foreground";

  return (
    <div className={chipClasses} aria-label={skill.name}>
      <Icon size="18" />
      <span className="font-medium">{skill.name}</span>
    </div>
  );
}

export function Skills() {
  const skills = enabledSkills;
  const categories = skillsSectionConfig.categories;

  return (
    <section className="cv-auto border-t border-dashed pt-6">
      <h2 className="no-js-visible section-heading">
        {skillsSectionConfig.title}
      </h2>
      {categories.map((category, groupIndex) => {
        const categorySkills = skills.filter(
          (skill) => skill.category === category.id,
        );

        if (categorySkills.length === 0) return null;

        return (
          <div
            key={category.id}
            className={cn(
              "flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-6 px-6 py-3.5 border-b",
              groupIndex === 3 ? "border-none" : "",
            )}
          >
            <span className="shrink-0 w-36 font-mono text-xs tracking-wider text-muted-foreground">
              {`0${groupIndex + 1}`.padStart(2, "0") + " " + category.label}
            </span>

            <div className="flex flex-wrap gap-2 flex-1">
              {categorySkills.map((skill) => (
                <SkillChip key={skill.id} skill={skill} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
