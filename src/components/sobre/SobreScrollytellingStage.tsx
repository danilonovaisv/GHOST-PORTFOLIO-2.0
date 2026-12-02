'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { useLocale } from '@/providers/LocaleProvider';
import {
  SOBRE_SCRUB_MEDIA,
  SOBRE_SCROLLYTELLING_MOMENTS,
  type DesktopSafeArea,
  type MobileSafeArea,
  type ScrollytellingMoment,
} from './sobreScrollytellingData';

function getDesktopSafeAreaClasses(area: DesktopSafeArea): string {
  switch (area) {
    case 'bottom-left-5':
      return 'lg:col-start-1 lg:col-span-5 lg:self-end lg:pb-[10vh]';
    case 'middle-right-6':
      return 'lg:col-start-7 lg:col-span-6 lg:self-center';
    case 'top-right-6':
      return 'lg:col-start-7 lg:col-span-6 lg:self-start lg:pt-[14vh]';
    case 'middle-left-5':
      return 'lg:col-start-1 lg:col-span-5 lg:self-center';
    case 'middle-left-6':
      return 'lg:col-start-1 lg:col-span-6 lg:self-center';
    case 'bottom-left-6':
      return 'lg:col-start-1 lg:col-span-6 lg:self-end lg:pb-[8vh]';
  }
}

function getMobileSafeAreaClasses(area: MobileSafeArea): string {
  return area === 'top'
    ? 'self-start pt-24 md:pt-28'
    : 'self-end pb-[10vh]';
}

function resolveMomentIndex(progress: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  for (let i = SOBRE_SCROLLYTELLING_MOMENTS.length - 1; i >= 0; i -= 1) {
    const moment = SOBRE_SCROLLYTELLING_MOMENTS[i];
    if (moment && clamped >= moment.start) {
      return i;
    }
  }
  return 0;
}

export function SobreScrollytellingStage() {
  const { locale } = useLocale();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [activeMomentIdx, setActiveMomentIdx] = useState(0);
  const [scrollPercent, setScrollPercent] = useState(0);

  // Detect viewport breakpoint (desktop vs mobile) & reduced-motion preference
  useEffect(() => {
    const mobileMq = window.matchMedia('(max-width: 767px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncPreferences = () => {
      setIsMobile(mobileMq.matches);
      setPrefersReducedMotion(motionMq.matches);
    };

    syncPreferences();
    mobileMq.addEventListener('change', syncPreferences);
    motionMq.addEventListener('change', syncPreferences);

    return () => {
      mobileMq.removeEventListener('change', syncPreferences);
      motionMq.removeEventListener('change', syncPreferences);
    };
  }, []);

  // Unlock iOS/mobile video decoder on first touch interaction
  useEffect(() => {
    const unlockVideo = () => {
      const video = videoRef.current;
      if (!video) return;
      video
        .play()
        .then(() => {
          video.pause();
        })
        .catch(() => {
          // Ignore autoplay restrictions; currentTime scrubbing still works
        });
    };

    window.addEventListener('touchstart', unlockVideo, {
      once: true,
      passive: true,
    });
    return () => window.removeEventListener('touchstart', unlockVideo);
  }, []);

  // Bidirectional scroll-to-video-time scrubbing with rAF lerp smoothing
  useEffect(() => {
    let rafId = 0;
    let targetProgress = 0;
    let currentProgress = 0;
    let lastReportedMoment = -1;
    let lastReportedPct = -1;

    const computeTargetProgress = () => {
      const container = containerRef.current;
      if (!container) return 0;
      const rect = container.getBoundingClientRect();
      const maxScroll = Math.max(1, container.offsetHeight - window.innerHeight);
      const traveled = -rect.top;
      return Math.max(0, Math.min(1, traveled / maxScroll));
    };

    const tick = () => {
      targetProgress = computeTargetProgress();

      if (prefersReducedMotion) {
        currentProgress = targetProgress;
      } else {
        const diff = targetProgress - currentProgress;
        currentProgress =
          Math.abs(diff) < 0.0004 ? targetProgress : currentProgress + diff * 0.16;
      }

      const video = videoRef.current;
      if (
        video &&
        video.readyState >= 2 &&
        Number.isFinite(video.duration) &&
        video.duration > 0 &&
        !video.seeking
      ) {
        const targetTime = currentProgress * video.duration;
        if (Math.abs(video.currentTime - targetTime) > 0.016) {
          video.currentTime = targetTime;
        }
      }

      const nextMoment = resolveMomentIndex(currentProgress);
      if (nextMoment !== lastReportedMoment) {
        lastReportedMoment = nextMoment;
        setActiveMomentIdx(nextMoment);
      }

      const nextPct = Math.round(currentProgress * 100);
      if (nextPct !== lastReportedPct) {
        lastReportedPct = nextPct;
        setScrollPercent(nextPct);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  const activeVideoSrc = isMobile
    ? SOBRE_SCRUB_MEDIA.mobileVideo
    : SOBRE_SCRUB_MEDIA.desktopVideo;

  const handleScrollToNextSection = () => {
    const target = document.getElementById('o-que-eu-faco');
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <section
      ref={containerRef}
      aria-labelledby="sobre-hero-heading"
      className="relative h-[600vh] w-full bg-[#040013] border-b border-white/10"
    >
      {/* Anchor marker for deep-links to #about-origin at Momento 03 (33%) */}
      <div
        id="about-origin"
        aria-hidden="true"
        className="pointer-events-none absolute top-[33%] left-0 h-px w-px"
      />

      {/* Sticky 100vh Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#040013]">
        {/* Poster / Preload Layer: guarantees zero black screen before video metadata/frame 0 settles */}
        <img
          src={SOBRE_SCRUB_MEDIA.poster}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            isVideoReady ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* Scrub-Encoded Single-Take Video */}
        <video
          ref={videoRef}
          key={activeVideoSrc}
          src={activeVideoSrc}
          poster={SOBRE_SCRUB_MEDIA.poster}
          preload="auto"
          muted
          playsInline
          disablePictureInPicture
          aria-hidden="true"
          onLoadedData={() => setIsVideoReady(true)}
          onCanPlay={() => setIsVideoReady(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* Subtle localized edge vignette for framing without darkening the whole frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#040013]/65 to-transparent"
        />

        {/* 6-Moment Editorial Overlay Grid (.std-grid) */}
        <div className="std-grid relative z-10 h-full">
          {SOBRE_SCROLLYTELLING_MOMENTS.map(
            (moment: ScrollytellingMoment, idx: number) => {
              const isActive = idx === activeMomentIdx;
              const isHeroHeading = idx === 0;
              const HeadingTag = isHeroHeading ? 'h1' : 'h2';

              const safeAreaClasses = `${getMobileSafeAreaClasses(
                moment.mobileSafeArea
              )} ${getDesktopSafeAreaClasses(moment.desktopSafeArea)}`;

              const transitionClasses = prefersReducedMotion
                ? isActive
                  ? 'opacity-100 pointer-events-auto'
                  : 'opacity-0 pointer-events-none'
                : isActive
                  ? 'opacity-100 translate-y-0 pointer-events-auto transition-all duration-500 ease-out'
                  : 'opacity-0 translate-y-3 pointer-events-none transition-all duration-400 ease-out';

              return (
                <article
                  key={moment.id}
                  aria-hidden={!isActive}
                  className={`col-span-4 md:col-span-8 row-start-1 col-start-1 flex flex-col justify-center ${safeAreaClasses} ${transitionClasses}`}
                >
                  {/* Localized contrast scrim strictly behind the text block */}
                  <div className="relative rounded-2xl bg-[#040013]/72 backdrop-blur-md border border-white/10 p-5 md:p-7 shadow-[0_20px_60px_rgba(4,0,19,0.75)]">
                    <p className="text-micro-mono text-[#4fe6ff] mb-3">
                      {moment.eyebrow[locale]}
                    </p>

                    <HeadingTag
                      id={isHeroHeading ? 'sobre-hero-heading' : undefined}
                      className={
                        isHeroHeading
                          ? 'text-display text-[#fcffff] leading-[1.06]'
                          : 'text-h1 text-[#fcffff] leading-[1.1]'
                      }
                    >
                      <span>{moment.headlinePrefix[locale]}</span>
                      <span className="text-[#4fe6ff]">
                        {moment.headlineAccent[locale]}
                      </span>
                      {moment.headlineSuffix ? (
                        <span>{moment.headlineSuffix[locale]}</span>
                      ) : null}
                    </HeadingTag>

                    <p className="text-body-editorial text-[#e2e6f0] mt-4 max-w-xl">
                      {moment.microcopy[locale]}
                    </p>

                    {moment.ctaLabel ? (
                      <div className="mt-6">
                        <button
                          type="button"
                          onClick={handleScrollToNextSection}
                          className="inline-flex items-center gap-2.5 rounded-full bg-[#0048ff] hover:bg-[#2e85f2] px-5 py-2.5 text-sm font-semibold text-[#fcffff] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4fe6ff]"
                        >
                          <span>{moment.ctaLabel[locale]}</span>
                          <ArrowDown className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            }
          )}
        </div>

        {/* Minimal Single-Take Timeline Progress Bar (bottom edge) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1 bg-white/10"
        >
          <div
            className="h-full bg-gradient-to-r from-[#0048ff] via-[#4fe6ff] to-[#f501d3]"
            style={{ width: `${scrollPercent}%` }}
          />
        </div>
      </div>
    </section>
  );
}
