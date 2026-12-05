import { Keyboard, Laptop, Lightbulb, Monitor as MonitorIcon, Mouse, Settings, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ArrowUpRight, Monitor } from "@/components/shared/site-icons";
import { setupConfig, type SetupIcon } from "@/config/setup";

const setupIcons: Record<SetupIcon, LucideIcon> = {
  laptop: Laptop,
  monitor: MonitorIcon,
  keyboard: Keyboard,
  mouse: Mouse,
  light: Lightbulb,
};

export function Setup() {
  return (
    <section className="cv-auto">
      <SectionHeading icon={Monitor} className="no-js-visible">
        {setupConfig.title}
      </SectionHeading>

      {setupConfig.items.length === 0 ? (
        <p className="px-6 pt-4 text-center font-mono text-xs text-muted-foreground">
          Setup details coming soon.
        </p>
      ) : (
        <div className="flex flex-col gap-2.5 px-6 pt-3.5 sm:flex-row sm:items-center sm:gap-6">
          <span id="setup-gear-label" className="flex w-36 shrink-0 items-center gap-1.5 font-mono text-xs tracking-wider text-muted-foreground">
            <Settings aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
            {setupConfig.gearLabel}
          </span>
          <ul aria-labelledby="setup-gear-label" className="flex flex-1 flex-wrap gap-2">
            {setupConfig.items.map((item) => {
              const Icon = setupIcons[item.icon];
              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="no-js-visible micro-transition inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-dashed px-3 py-1 text-sm font-medium text-muted-foreground hover:border-solid hover:bg-muted/40 hover:text-foreground focus-visible:border-solid focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <Icon aria-hidden="true" className="size-[18px] shrink-0" strokeWidth={1.75} />
                    {item.name}
                    <ArrowUpRight aria-hidden="true" className="size-3 shrink-0" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
