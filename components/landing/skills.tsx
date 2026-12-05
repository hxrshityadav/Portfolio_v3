import { skillsConfig, skillsSectionConfig } from "@/config/skills";
import type { SkillIcon, SkillItem } from "@/config/types";
import { SectionHeading } from "@/components/shared/section-heading";
import { Layers } from "@/components/shared/site-icons";
import JSIcon from "@/public/stacks/js";
import NextjsIcon from "@/public/stacks/nextjs";
import ReactIcon from "@/public/stacks/react";
import ShadcnIcon from "@/public/stacks/shadcn";
import TailwindIcon from "@/public/stacks/tailwind";
import TSIcon from "@/public/stacks/ts";
import { Database } from "lucide-react";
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
  sql: function SqlIcon({ size }) {
    return <Database size={Number(size)} strokeWidth={1.75} aria-hidden="true" />;
  },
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
    <section className="cv-auto">
      <SectionHeading icon={Layers} className="no-js-visible">
        {skillsSectionConfig.title}
      </SectionHeading>
      {categories.map((category, groupIndex) => {
        const categorySkills = skills.filter(
          (skill) => skill.category === category.id,
        );

        if (categorySkills.length === 0) return null;

        return (
          <div
            key={category.id}
            className="flex flex-col gap-2.5 border-b px-6 py-3.5 last:border-b-0 last:pb-0 sm:flex-row sm:items-center sm:gap-6"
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
