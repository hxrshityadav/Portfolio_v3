"use client";

import Image from "next/image";

import { SiteSticker } from "@/components/shared/site-sticker";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { VerseText } from "@/components/verse-text";
import { HeroSocialLinks } from "@/components/landing/hero-social-links";
import { heroConfig } from "@/config/hero";
import type { SocialPreview } from "@/config/types";
import { personalClientConfig } from "@/config/site-client";
import { trackEvent } from "@/lib/analytics";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useHaptic } from "react-haptic";

import styles from "./hero.module.css";

const locationTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: personalClientConfig.location.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

export function Hero({ socialPreviews }: { socialPreviews: Record<string, SocialPreview> }) {
  const { vibrate } = useHaptic();

  // react-haptic appends a hidden switch input to <body> to trigger iOS
  // haptics. It is not a real control, so keep it out of the accessibility
  // tree and the tab order.
  useEffect(() => {
    document.querySelectorAll<HTMLInputElement>("body > label > input[switch]").forEach((input) => {
      input.tabIndex = -1;
      input.setAttribute("aria-hidden", "true");
      input.parentElement?.setAttribute("aria-hidden", "true");
    });
  }, []);
  const vibrateAudio = useRef<HTMLAudioElement>(null);
  const lastWaveTrackRef = useRef<number>(0);
  const [isLocationTooltipOpen, setIsLocationTooltipOpen] = useState(false);
  const [locationTime, setLocationTime] = useState<string | null>(null);

  const [beforeHighlight, afterHighlight] = heroConfig.description.split(
    heroConfig.descriptionHighlight,
  );
  const headlineAfter = heroConfig.headlineAfter
    ? /^[.,!?;:]/.test(heroConfig.headlineAfter)
      ? heroConfig.headlineAfter
      : ` ${heroConfig.headlineAfter}`
    : "";

  const handleWaveAudio = (play: boolean, interactionType: "hover" | "touch" = "hover") => {
    const audio = vibrateAudio.current;
    if (!audio) {
      return;
    }

    if (play) {
      const now = Date.now();
      if (now - lastWaveTrackRef.current > 5000) {
        trackEvent("hero_wave_hovered", { interaction_type: interactionType });
        lastWaveTrackRef.current = now;
      }
      audio.currentTime = 0;
      audio.playbackRate = 1;
      audio.volume = 0.6;
      audio.play().catch(() => {});
      return;
    }

    audio.pause();
    audio.currentTime = 0;
  };

  useEffect(() => {
    if (!isLocationTooltipOpen) return;

    const updateLocationTime = () => {
      setLocationTime(locationTimeFormatter.format(new Date()));
    };

    updateLocationTime();
    const intervalId = window.setInterval(updateLocationTime, 1000);

    return () => window.clearInterval(intervalId);
  }, [isLocationTooltipOpen]);

  useEffect(() => {
    const vibrate = vibrateAudio.current;

    return () => {
      vibrate?.pause();
    };
  }, []);

  return (
    <section className="relative z-20 px-6">
      <div className="flex flex-col items-start gap-2">
        <div className="w-full min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 max-sm:justify-between">
            <div className="flex min-w-0 items-center gap-1 text-xl  font-mono font-semibold tracking-wide sm:text-2xl">
            <Image
              src={personalClientConfig.avatar.src}
              alt={personalClientConfig.avatar.alt}
              width={40}
              height={40}
              sizes="40px"
              priority
              className="mr-2 size-9 shrink-0 -rotate-3 rounded-md border-2 border-background object-cover shadow-[0_1px_3px_rgb(0_0_0/0.25)] ring-1 ring-border transition-transform duration-200 motion-safe:hover:rotate-0 sm:size-10"
            />
            <VerseText
              text={heroConfig.greeting}
              className="font-serif"
              style={
                {
                  "--vt-ink": "var(--foreground)",
                  "--vt-blend": "var(--verse-text-blend, multiply)",
                  "--vt-leading": "inherit",
                } as CSSProperties
              }
            />
            <span className={`${styles.wave} no-js-visible flex items-center`}>
              <span
                className="inline-block text-xl leading-none"
                onMouseEnter={() => {
                  vibrate();
                  handleWaveAudio(true, "hover");
                }}
                onMouseLeave={() => handleWaveAudio(false)}
                onFocus={() => handleWaveAudio(true, "hover")}
                onBlur={() => handleWaveAudio(false)}
                onTouchStart={() => handleWaveAudio(true, "touch")}
                onTouchEnd={() => handleWaveAudio(false)}
              >
                {typeof heroConfig.waveEmoji === "string" ? (
                  <span
                    className="inline-block hover:animate-wave"
                    style={{ transformOrigin: "70% 70%" }}
                  >
                    {heroConfig.waveEmoji}
                  </span>
                ) : (
                  <heroConfig.waveEmoji
                    size="1em"
                    loading="eager"
                    style={{ display: "block" }}
                    className="transition-transform duration-200 ease-out motion-safe:hover:scale-110 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                )}
              </span>
            </span>
            </div>
            <span
              aria-hidden="true"
              className={`${styles.dot} no-js-visible size-2 rounded-full bg-muted ring-1 ring-inset ring-muted max-sm:hidden`}
            />
            <Tooltip onOpenChange={setIsLocationTooltipOpen}>
              <TooltipTrigger
                className="group micro-transition flex min-h-4 shrink-0 items-center whitespace-nowrap rounded-sm text-xs text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20 hover:text-foreground sm:text-sm"
              >
                <span className={`${styles.location} no-js-visible flex items-center gap-1.5`}>
                  <SiteSticker
                    name="earth"
                    size={18}
                    loading="eager"
                    style={{ display: "block" }}
                    className="shrink-0 transition-transform duration-300 ease-out motion-safe:group-hover:rotate-12 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:rotate-12 motion-safe:group-focus-visible:scale-110 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                  <span className="inline-block font-sans">
                    {personalClientConfig.location.label}
                  </span>
                </span>
              </TooltipTrigger>
              <TooltipContent>
                <span className="font-sans text-xs tracking-wider">
                  {locationTime ?? "--:--:--"}
                </span>
              </TooltipContent>
            </Tooltip>
          </div>

          <h1
            className={`${styles.headline} no-js-visible text-lg sm:text-sm md:text-lg font-semibold leading-[1.05] tracking-tight text-balance`}
          >
            <span className="whitespace-nowrap">
              {heroConfig.headlineBefore}{" "}
              <SiteSticker
                name="crt-monitor"
                size="1.2em"
                loading="eager"
                className={`${styles.headlineSticker} no-js-visible`}
              />{" "}
              {heroConfig.highlightedPhrases[0]}
            </span>{" "}
            <span className="whitespace-nowrap">
              {heroConfig.headlineConnector} {heroConfig.highlightedPhrases[1]}
            </span>
            {headlineAfter}
          </h1>

          <p
            className={`${styles.description} no-js-visible mt-2 text-sm text-muted-foreground max-sm:text-xs`}
          >
            {afterHighlight === undefined ? (
              heroConfig.description
            ) : (
              <>
                {beforeHighlight}
                <span className="underline decoration-border/50 underline-offset-4">
                  {heroConfig.descriptionHighlight}
                </span>
                {afterHighlight}
              </>
            )}
          </p>

          <HeroSocialLinks
            previews={socialPreviews}
            className={`${styles.socials} no-js-visible pt-3`}
          />
        </div>
      </div>

      <audio src="/vibration.mp3" ref={vibrateAudio} loop preload="none" />
    </section>
  );
}
