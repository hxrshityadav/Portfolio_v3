import { SectionHeading } from "@/components/shared/section-heading";
import { CodeXml } from "@/components/shared/site-icons";
import { githubSectionConfig } from "@/config/github";

export function GitSkeleton() {
  return (
    <section>
      <SectionHeading icon={CodeXml}>{githubSectionConfig.title}</SectionHeading>
      <div aria-hidden="true" className="motion-safe:animate-pulse">
        <div className="overflow-hidden px-2 pt-2">
          <div className="flex w-max pb-1">
            {Array.from({ length: 53 }, (_, week) => (
              <div key={week} className="w-[13px]">
                <div className="mb-2 h-4" />
                {Array.from({ length: 7 }, (_, day) => (
                  <div
                    key={day}
                    className="flex size-[13px] items-center justify-center"
                  >
                    <div className="size-[9px] rounded-full bg-muted" />
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between gap-2 px-0.5">
            <div className="flex h-4 items-center">
              <div className="h-2 w-24 rounded-md bg-muted sm:w-64" />
            </div>
            <div className="flex h-4 items-center">
              <div className="h-2 w-36 rounded-md bg-muted sm:w-44" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
