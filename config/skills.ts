import type { SkillCategoryConfig, SkillItem } from "@/config/types";

export const skillsSectionConfig = {
  title: "Stack",
  categories: [
    { id: "language", label: "Language" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend" },
    { id: "tools", label: "Tools" },
  ] as SkillCategoryConfig[],
};

/** Edit this list to change the Stack section. `order` sets the position. */
const skills: Array<Omit<SkillItem, "order" | "enabled">> = [
  { id: "java", name: "Java", icon: "java", category: "language" },
  { id: "javascript", name: "JavaScript", icon: "javascript", category: "language" },
  { id: "typescript", name: "TypeScript", icon: "typescript", category: "language" },
  { id: "python", name: "Python", icon: "python", category: "language" },
  { id: "sql", name: "SQL", icon: "sql", category: "language" },

  { id: "react", name: "React", icon: "react", category: "frontend" },
  { id: "nextjs", name: "Next.js", icon: "nextjs", category: "frontend" },
  { id: "tailwind", name: "Tailwind CSS", icon: "tailwind", category: "frontend" },
  { id: "shadcn", name: "shadcn/ui", icon: "shadcn", category: "frontend" },
  { id: "framer-motion", name: "Framer Motion", icon: "framer", category: "frontend" },

  { id: "spring-boot", name: "Spring Boot", icon: "spring-boot", category: "backend" },
  { id: "postgresql", name: "PostgreSQL", icon: "postgresql", category: "backend" },
  { id: "mysql", name: "MySQL", icon: "mysql", category: "backend" },
  { id: "supabase", name: "Supabase", icon: "supabase", category: "backend" },
  { id: "firebase", name: "Firebase", icon: "firebase", category: "backend" },

  { id: "git", name: "Git", icon: "git", category: "tools" },
  { id: "docker", name: "Docker", icon: "docker", category: "tools" },
  { id: "postman", name: "Postman", icon: "postman", category: "tools" },
  { id: "vercel", name: "Vercel", icon: "vercel", category: "tools" },
  { id: "linux", name: "Linux", icon: "linux", category: "tools" },
];

export const skillsConfig: SkillItem[] = skills.map((skill, index) => ({
  ...skill,
  order: index + 1,
  enabled: true,
}));
