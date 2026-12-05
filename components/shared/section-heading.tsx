import type { ComponentType, ReactNode } from "react";
import type { SiteIconProps } from "@/components/shared/site-icons";
import { cn } from "@/lib/utils";

/**
 * Home-page section heading: the site's heading band with a small
 * hand-drawn icon from the same sprite set as the header controls.
 */
export function SectionHeading({
  icon: Icon,
  children,
  className,
  id,
}: {
  icon: ComponentType<SiteIconProps>;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <h2 id={id} className={cn("section-heading flex items-center gap-2", className)}>
      <Icon size={20} className="size-5 shrink-0 text-muted-foreground" />
      <span>{children}</span>
    </h2>
  );
}
