import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { Footer } from "@/components/landing/footer";
import { ArrowDoodle } from "@/components/shared/doodles";
import { JsonLd, PageIntro, breadcrumb } from "@/components/shared/page-intro";
import { resumeConfig } from "@/config/resume";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const PAGE_URL = `${siteConfig.meta.url}/resume`;
const DESCRIPTION =
  "Harshit Yadav's resume: education, projects and skills. View it here or download the PDF.";

export const metadata: Metadata = {
  title: "Resume",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "profile",
    url: PAGE_URL,
    title: "Resume — Harshit Yadav",
    description: DESCRIPTION,
    siteName: siteConfig.meta.shortTitle,
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume — Harshit Yadav",
    description: DESCRIPTION,
    creator: siteConfig.meta.twitterCreator,
  },
};

function resumeSources() {
  const hasLocalPdf = existsSync(
    path.join(/*turbopackIgnore: true*/ process.cwd(), "public", resumeConfig.localPdfPath),
  );
  if (hasLocalPdf) {
    return {
      embed: `${resumeConfig.localPdfPath}#view=FitH`,
      open: resumeConfig.localPdfPath,
      download: resumeConfig.localPdfPath,
    };
  }
  const id = resumeConfig.googleDriveFileId;
  return {
    embed: `https://drive.google.com/file/d/${id}/preview`,
    open: `https://drive.google.com/file/d/${id}/view`,
    download: `https://drive.google.com/uc?export=download&id=${id}`,
  };
}

const pill =
  "group inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" />
    </svg>
  );
}

export default function ResumePage() {
  const sources = resumeSources();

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
              breadcrumb(siteConfig.meta.url, "Resume", PAGE_URL),
              {
                "@type": "ProfilePage",
                "@id": `${PAGE_URL}#webpage`,
                url: PAGE_URL,
                name: resumeConfig.title,
                description: DESCRIPTION,
                mainEntity: { "@id": `${siteConfig.meta.url}/#person` },
              },
            ],
          }}
        />

        <PageIntro label="Resume" sticker="nav-resume" title="Resume" description={DESCRIPTION}>
          <div className="flex flex-wrap items-center gap-2 px-6 pt-4">
            <a
              href={sources.download}
              download={resumeConfig.fileName}
              className={cn(pill, "bg-foreground text-background hover:bg-foreground/85")}
            >
              <DownloadIcon className="size-4" />
              Download PDF
            </a>
            <a
              href={sources.open}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(pill, "bg-secondary text-secondary-foreground hover:bg-secondary/80")}
            >
              Open in new tab
              <ArrowDoodle className="size-4" />
            </a>
          </div>
        </PageIntro>

        <section aria-label="Resume preview" className="border-t border-dashed px-4 py-6 sm:px-6">
          <div className="overflow-hidden rounded-lg border bg-muted/30 shadow-[0_1px_0_var(--border)]">
            <iframe
              src={sources.embed}
              title="Harshit Yadav's resume (PDF)"
              loading="lazy"
              className="block h-[75dvh] min-h-[32rem] w-full bg-white"
              allow="autoplay"
            />
          </div>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Preview not loading?{" "}
            <a
              href={sources.open}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border underline-offset-4 hover:text-foreground"
            >
              Open the PDF
            </a>{" "}
            or{" "}
            <a
              href={sources.download}
              download={resumeConfig.fileName}
              className="underline decoration-border underline-offset-4 hover:text-foreground"
            >
              download it
            </a>
            .
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
