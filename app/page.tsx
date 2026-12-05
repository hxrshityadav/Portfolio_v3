import dynamic from "next/dynamic";
import { About } from "@/components/landing/about";
import { Footer } from "@/components/landing/footer";
import { GitHubSection } from "@/components/landing/github-section";
import { Hero } from "@/components/landing/hero";
import { HomeBlog } from "@/components/landing/home-blog";
import { HomeProjectExplorer, type HomeProjectItem } from "@/components/landing/home-project-explorer";
import { ProfileBanner } from "@/components/landing/profile-banner";
import { GitSkeleton } from "@/components/skeletons/github-skeleton";
import { Bookshelf } from "@/components/landing/bookshelf";
import { Setup } from "@/components/landing/setup";
import { getEnabledBooks } from "@/config/books";
import { Skills } from "@/components/landing/skills";
import { PixelDissolve } from "@/components/ui/pixel-dissolve";
import { SideNote } from "@/components/shared/side-note";
import { projectsConfig, projectsSectionConfig } from "@/config/projects";
import { sectionNotes } from "@/config/section-notes";
import { siteConfig } from "@/config/site";
import { getAllPosts } from "@/lib/blog";
import { getSocialPreviews } from "@/lib/social-profiles";
import type { SectionId } from "@/config/types";
import type { ReactElement } from "react";
import { Suspense } from "react";
const HomeSectionRail = dynamic(() =>
  import("@/components/landing/home-section-rail").then(
    (mod) => mod.HomeSectionRail,
  ),
);

const homeProjects: HomeProjectItem[] = projectsConfig
  .filter((project) => project.enabled !== false)
  .sort((a, b) => a.order - b.order)
  .map((project) => ({
    id: project.id,
    title: project.title,
    description: project.description,
    status: project.status,
    liveUrl: project.liveUrl,
    image: project.image,
    imageAlt: project.imageAlt,
    card: project.card,
  }));

export default async function Home() {
  const [socialPreviews, posts] = await Promise.all([
    getSocialPreviews(),
    siteConfig.sectionFlags.blog ? getAllPosts() : [],
  ]);
  const staticSections: Partial<
    Record<Exclude<SectionId, "github">, () => ReactElement>
  > = {
    skills: () => <Skills />,
    setup: () => <Setup />,
    bookshelf: () => <Bookshelf books={getEnabledBooks()} />,
    about: () => <About />,
    blog: () => <HomeBlog posts={posts} />,
    projects: () => (
      <HomeProjectExplorer
        projects={homeProjects}
        title={projectsSectionConfig.title}
        upcomingTitle={projectsSectionConfig.upcomingTitle}
      />
    ),
  };
  const showGithub = siteConfig.sectionFlags.github;
  const visibleSections = siteConfig.sectionOrder.filter(
    (id) => siteConfig.sectionFlags[id] && (id !== "github" || showGithub),
  );

  return (
    <>
      <main
        id="main-content"
        className="relative flex min-h-dvh flex-col gap-y-6 overflow-x-clip border-x bg-background xl:overflow-x-visible"
      >
        <div id="hero" className="bg-background scroll-mt-20">
          <ProfileBanner />
          <Hero socialPreviews={socialPreviews} />
        </div>
        {siteConfig.sectionOrder.map((sectionId) => {
          if (
            !siteConfig.sectionFlags[sectionId] ||
            (sectionId === "github" && !showGithub)
          ) {
            return null;
          }

          const renderSection =
            sectionId === "github" ? null : staticSections[sectionId];
          if (sectionId !== "github" && !renderSection) {
            return null;
          }

          const content =
            sectionId === "github" ? (
              <Suspense key="github" fallback={<GitSkeleton />}>
                <GitHubSection />
              </Suspense>
            ) : (
              renderSection!()
            );
          const note = sectionNotes[sectionId];

          return (
            <div
              key={sectionId}
              id={sectionId}
              className="relative bg-background scroll-mt-20"
            >
              {note && <SideNote side={note.side}>{note.text}</SideNote>}
              {content}
            </div>
          );
        })}
      </main>
      <Footer compact />
      <HomeSectionRail
        items={[
          { id: "hero", label: "Top" },
          ...visibleSections.map((id) => ({
            id,
            label: id === "github" ? "GitHub" : `${id.charAt(0).toUpperCase()}${id.slice(1)}`,
          })),
        ]}
      />
      <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-50 mx-auto w-full max-w-[var(--frame-max-w)]">
        <div aria-hidden="true" className="bottom-blur" />
        <PixelDissolve />
      </div>
    </>
  );
}
