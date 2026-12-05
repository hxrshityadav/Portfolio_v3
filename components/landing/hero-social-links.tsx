"use client";

import { useEffect, useId, useRef, useState, type ComponentType, type PointerEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, FileText, Mail, MapPin } from "lucide-react";
import { LazyMotion, m, useSpring, type MotionValue } from "motion/react";
import { Popover } from "radix-ui";
import { FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";
import { SiInstagram, SiMedium, SiSubstack } from "react-icons/si";
import { socialSectionConfig, socialsConfig } from "@/config/socials";
import type { SocialIcon, SocialLink, SocialPreview } from "@/config/types";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import X from "@/public/x-icon";

type IconProps = { className?: string };

/* Monochrome marks that inherit the label colour (and follow the theme). */
const socialIcons: Record<SocialIcon, ComponentType<IconProps>> = {
  github: function GitHubIcon({ className }) {
    return <FaGithub className={className} aria-hidden="true" />;
  },
  x: function XIcon({ className }) {
    return (
      <span className={cn("inline-flex", className)} aria-hidden="true">
        <X size="100%" color="currentColor" />
      </span>
    );
  },
  linkedin: function LinkedInIcon({ className }) {
    return <FaLinkedin className={className} aria-hidden="true" />;
  },
  gmail: function EmailIcon({ className }) {
    return <Mail className={className} strokeWidth={1.75} aria-hidden="true" />;
  },
  instagram: function InstagramIcon({ className }) {
    return <SiInstagram className={className} aria-hidden="true" />;
  },
  youtube: function YouTubeIcon({ className }) {
    return <FaYoutube className={className} aria-hidden="true" />;
  },
  medium: function MediumIcon({ className }) {
    return <SiMedium className={className} aria-hidden="true" />;
  },
  substack: function SubstackIcon({ className }) {
    return <SiSubstack className={className} aria-hidden="true" />;
  },
  resume: function ResumeIcon({ className }) {
    return <FileText className={className} strokeWidth={1.75} aria-hidden="true" />;
  },
};

const socials = socialsConfig
  .filter((item) => item.enabled !== false && item.href)
  .sort((a, b) => a.order - b.order);

function accessibleName(social: SocialLink) {
  if (social.action === "mailto") return `Email ${social.handle}`;
  if (social.action === "internal") return social.platform;
  return `${social.platform}: ${social.handle} (opens in a new tab)`;
}

/* ---------------------------------------------------------------- card -- */

const loadDomAnimation = () => import("motion/react").then((mod) => mod.domAnimation);

/* The floating shell: anchored and collision-aware (Radix), plus the
   entrance and exit. The inner layer carries the cursor offset, so the two
   transforms never fight. */
const shellClass =
  "z-50 outline-hidden origin-(--radix-popover-content-transform-origin) " +
  "motion-safe:data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.97] data-[state=open]:duration-200 " +
  "data-[state=closed]:pointer-events-none motion-safe:data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.98] data-[state=closed]:duration-150 " +
  "data-[side=bottom]:slide-in-from-top-1.5 data-[side=top]:slide-in-from-bottom-1.5";

/* Same surface as the site's popovers (components/ui/popover.tsx). */
const boxClass =
  "max-h-(--radix-popover-content-available-height) w-72 max-w-[calc(100dvw-2rem)] overflow-auto rounded-lg bg-popover p-3.5 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10";

function Avatar({ preview, social }: { preview: SocialPreview; social: SocialLink }) {
  const Icon = socialIcons[social.icon];
  const [failed, setFailed] = useState(false);

  if (preview.kind === "resume" || preview.kind === "email") {
    return (
      <span className="flex size-11 shrink-0 items-center justify-center rounded-md border bg-muted/40 text-muted-foreground">
        <Icon className="size-5" />
      </span>
    );
  }

  const showImage = preview.avatar && !failed;
  return (
    <span className="relative shrink-0">
      {showImage ? (
        <Image
          src={preview.avatar!}
          alt={`${preview.name}'s ${social.platform} profile picture`}
          width={44}
          height={44}
          unoptimized
          onError={() => setFailed(true)}
          className="size-11 rounded-full bg-muted object-cover ring-1 ring-border"
        />
      ) : (
        // Fallback: the platform mark, never another account's photo.
        <span className="flex size-11 items-center justify-center rounded-full bg-muted ring-1 ring-border">
          <Icon className="size-5 text-muted-foreground" />
        </span>
      )}
      {showImage && (
        <span className="absolute -right-1 -bottom-1 flex size-5 items-center justify-center rounded-full bg-popover text-foreground ring-1 ring-border">
          <Icon className="size-3" />
        </span>
      )}
    </span>
  );
}

function PreviewCard({ social, preview }: { social: SocialLink; preview: SocialPreview }) {
  const subtitle = preview.kind === "resume" ? "Resume" : social.handle;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <Avatar preview={preview} social={social} />
        <div className="min-w-0">
          <p className="truncate font-medium leading-tight text-foreground">{preview.name}</p>
          <p className="mt-0.5 truncate font-mono text-xs text-muted-foreground">{subtitle}</p>
        </div>
      </div>

      {preview.bio && (
        <p className="line-clamp-3 text-[13px] leading-5 text-muted-foreground text-pretty">{preview.bio}</p>
      )}

      {preview.location && (
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="size-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          {preview.location}
        </p>
      )}

      {preview.note && preview.note.value && (
        <p className="line-clamp-2 text-xs text-muted-foreground">
          <span className="font-mono uppercase tracking-wider text-muted-foreground/80">{preview.note.label}</span>{" "}
          <span className="text-foreground/90">{preview.note.value}</span>
        </p>
      )}

      {preview.stats && preview.stats.length > 0 && (
        <dl className="flex flex-wrap gap-x-5 gap-y-1 border-t border-dashed pt-3">
          {preview.stats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-1.5">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-medium tabular-nums text-foreground">{stat.value}</dd>
              <span aria-hidden="true" className="text-xs text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </dl>
      )}

      {preview.actions && preview.actions.length > 0 ? (
        <div className="flex gap-2 border-t border-dashed pt-3">
          {preview.actions.map((action) => (
            <a
              key={action.label}
              href={action.href}
              {...(action.download ? { download: true } : {})}
              {...(action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="micro-transition inline-flex h-8 items-center rounded-md border border-dashed px-3 text-xs font-medium text-muted-foreground hover:border-solid hover:bg-muted/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              {action.label}
            </a>
          ))}
        </div>
      ) : (
        <a
          href={social.href}
          {...(social.action === "external" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="micro-transition -mx-1 rounded-sm px-1 text-xs text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          {social.action === "mailto" ? "Write an email" : `Open on ${social.platform}`}
        </a>
      )}
    </div>
  );
}

function FollowLayer({ x, y, children }: { x: MotionValue<number>; y: MotionValue<number>; children: ReactNode }) {
  return (
    <m.div style={{ x, y }} className="will-change-transform">
      {children}
    </m.div>
  );
}

/* -------------------------------------------------------------- button -- */

const chipClass =
  "group/chip micro-transition flex h-10 items-stretch overflow-hidden rounded-lg border border-dashed text-sm font-medium text-muted-foreground " +
  "hover:border-solid hover:border-foreground/20 hover:bg-muted/40 hover:text-foreground " +
  "has-[:focus-visible]:border-solid has-[:focus-visible]:text-foreground " +
  "data-[open=true]:border-solid data-[open=true]:border-foreground/20 data-[open=true]:bg-muted/40 data-[open=true]:text-foreground " +
  "motion-reduce:transition-none sm:h-9";

/* Cursor-following: the card drifts with the pointer while it moves across
   the button, within a small box, on a spring (no React re-renders). */
const FOLLOW_X = 14; // px either side
const FOLLOW_Y = 4;
const SPRING = { stiffness: 300, damping: 30, mass: 0.6 };
// Reserve more clearance than the spring can travel, including after a flip.
const COLLISION_PADDING = 16;
const SIDE_OFFSET = 10;
type PreviewMode = "hover" | "keyboard" | "toggle";

function SocialButton({
  social,
  preview,
  mode,
  instant,
  onOpenChange,
}: {
  social: SocialLink;
  preview?: SocialPreview;
  mode: PreviewMode | null;
  instant: boolean;
  onOpenChange: (mode: PreviewMode | null) => void;
}) {
  const open = mode !== null;
  const previewId = useId();
  const canFollow = useRef(false);
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);
  const timer = useRef<number>(0);
  const anchor = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const restoringFocus = useRef(false);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => {
      canFollow.current = query.matches;
      if (!query.matches) {
        x.jump(0);
        y.jump(0);
      }
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [x, y]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const follow = (event: PointerEvent<HTMLAnchorElement>, jump: boolean) => {
    if (!canFollow.current || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relative = (position: number) => Math.max(-1, Math.min(1, position * 2 - 1));
    const targetX = relative((event.clientX - rect.left) / rect.width) * FOLLOW_X;
    const targetY = relative((event.clientY - rect.top) / rect.height) * FOLLOW_Y;
    if (jump) {
      x.jump(targetX);
      y.jump(targetY);
    } else {
      x.set(targetX);
      y.set(targetY);
    }
  };

  const changeMode = (next: PreviewMode | null) => {
    window.clearTimeout(timer.current);
    if (next === "keyboard" || next === "toggle") {
      x.jump(0);
      y.jump(0);
    }
    onOpenChange(next);
  };

  const leaveHover = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    if (mode === "hover" && !content.current?.contains(document.activeElement)) {
      timer.current = window.setTimeout(() => onOpenChange(null), 140);
    }
  };

  const previewLabel = preview?.kind === "resume" || preview?.kind === "email"
    ? `Preview ${social.platform.toLowerCase()}`
    : `Preview ${social.platform} profile`;
  const Icon = socialIcons[social.icon];
  const external = social.action === "external";

  const link = (
    <Link
      ref={linkRef}
      href={social.href!}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={accessibleName(social)}
      aria-controls={open ? previewId : undefined}
      onClick={() =>
        trackEvent("social_link_clicked", {
          platform: social.platform,
          url: social.href!,
          location: "hero",
        })
      }
      onPointerEnter={(event) => {
        if (!preview || event.pointerType !== "mouse" || (mode && mode !== "hover")) return;
        window.clearTimeout(timer.current);
        follow(event, !open);
        if (instant) changeMode("hover");
        else if (!open) timer.current = window.setTimeout(() => changeMode("hover"), 120);
      }}
      onPointerMove={(event) => {
        if (preview && (!mode || mode === "hover")) follow(event, false);
      }}
      onPointerLeave={leaveHover}
      onFocus={(event) => {
        if (preview && !restoringFocus.current && event.currentTarget.matches(":focus-visible")) {
          changeMode("keyboard");
        }
      }}
      className="micro-press inline-flex items-center gap-2 px-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring"
    >
      <Icon className="size-4 shrink-0 text-muted-foreground transition-colors group-hover/chip:text-foreground group-has-[:focus-visible]/chip:text-foreground motion-reduce:transition-none" />
      <span>{social.platform}</span>
    </Link>
  );

  if (!preview) {
    return <li className={chipClass}>{link}</li>;
  }

  return (
    <li>
      <Popover.Root open={open} onOpenChange={(next) => changeMode(next ? "toggle" : null)}>
        <Popover.Anchor asChild>
          <div ref={anchor} className={chipClass} data-open={open}>
            {link}
            <Popover.Trigger asChild>
              <button
                ref={toggleRef}
                type="button"
                aria-label={previewLabel}
                aria-controls={open ? previewId : undefined}
                className="hidden w-8 items-center justify-center border-l border-dashed text-muted-foreground pointer-coarse:inline-flex focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring"
              >
                <ChevronDown
                  className={cn("size-3.5 transition-transform motion-reduce:transition-none", mode === "toggle" && "rotate-180")}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            </Popover.Trigger>
          </div>
        </Popover.Anchor>

        {/* Inline DOM order puts the actions immediately after their trigger. */}
        <Popover.Content
          ref={content}
          id={previewId}
          aria-label={previewLabel}
          inert={!open}
          side="bottom"
          align="start"
          sideOffset={SIDE_OFFSET}
          collisionPadding={COLLISION_PADDING}
          sticky="always"
          onOpenAutoFocus={(event) => event.preventDefault()}
          onCloseAutoFocus={(event) => event.preventDefault()}
          onFocusOutside={(event) => {
            if (anchor.current?.contains(event.target as Node)) event.preventDefault();
          }}
          onEscapeKeyDown={() => {
            if (mode === "hover" && !content.current?.contains(document.activeElement)) return;
            restoringFocus.current = true;
            (mode === "toggle" ? toggleRef : linkRef).current?.focus();
            restoringFocus.current = false;
          }}
          onKeyDownCapture={(event) => {
            // Allow normal browser Tab order at either end of this non-modal card.
            if (event.key !== "Tab" || event.altKey || event.ctrlKey || event.metaKey) return;
            const actions = event.currentTarget.querySelectorAll("a");
            const edge = event.shiftKey ? actions[0] : actions[actions.length - 1];
            if (event.target === edge) event.stopPropagation();
          }}
          onPointerEnter={(event) => {
            if (event.pointerType !== "mouse" || mode !== "hover") return;
            window.clearTimeout(timer.current);
            x.jump(x.get());
            y.jump(y.get());
          }}
          onPointerLeave={leaveHover}
          className={cn(shellClass, instant && "data-[state=closed]:hidden")}
        >
          <FollowLayer x={x} y={y}>
            <div className={boxClass}>
              <PreviewCard social={social} preview={preview} />
            </div>
          </FollowLayer>
        </Popover.Content>
      </Popover.Root>
    </li>
  );
}

/* ---------------------------------------------------------------- list -- */

export function HeroSocialLinks({
  previews,
  className,
}: {
  previews: Record<string, SocialPreview>;
  className?: string;
}): ReactNode {
  // One card at a time: opening another replaces the current one at once,
  // so sweeping across the row never stacks or flickers cards.
  const [active, setActive] = useState<{ id: string; mode: PreviewMode } | null>(null);

  return (
    <LazyMotion features={loadDomAnimation}>
      <div className={className}>
        <p className="text-sm text-muted-foreground max-sm:text-xs">
          {socialSectionConfig.label}{" "}
          <span className="font-medium text-foreground">{socialSectionConfig.emphasis}</span>
        </p>
        <ul className="mt-2.5 flex flex-wrap gap-2" aria-label="Social profiles">
          {socials.map((social) => (
            <SocialButton
              key={social.id}
              social={social}
              preview={previews[social.id]}
              mode={active?.id === social.id ? active.mode : null}
              instant={active !== null && active.id !== social.id}
              onOpenChange={(next) =>
                setActive((current) => (next ? { id: social.id, mode: next } : current?.id === social.id ? null : current))
              }
            />
          ))}
        </ul>
      </div>
    </LazyMotion>
  );
}
