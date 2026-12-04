import type { ReactNode } from "react";
import { PortfolioSticker, type NavigationStickerName } from "@/components/shared/portfolio-sticker";

/**
 * Top of a sub-page (Blog, Projects, Resume): a small sticker label, the page
 * heading in the site's dashed section style, and an optional one-line intro.
 */
export function PageIntro({
  label,
  sticker,
  title,
  description,
  children,
}: {
  label: string;
  sticker: NavigationStickerName;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="pt-4">
      <p className="flex items-center gap-1.5 px-6 pb-4 text-xs text-muted-foreground">
        <PortfolioSticker name={sticker} size={20} className="size-5 -rotate-6" />
        {label}
      </p>
      <h1 className="section-heading">{title}</h1>
      {description && (
        <p className="px-6 pt-3 text-sm text-muted-foreground text-pretty">{description}</p>
      )}
      {children}
    </section>
  );
}

/** Serialises JSON-LD safely for a <script> tag. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function breadcrumb(siteUrl: string, name: string, url: string) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name, item: url },
    ],
  };
}
