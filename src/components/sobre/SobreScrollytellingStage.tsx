'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowDown, Pause, Play } from 'lucide-react';
import type { Locale } from '@/config/i18n';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useLocale } from '@/providers/LocaleProvider';
import {
  SOBRE_SCRUB_MEDIA,
  SOBRE_SCROLLYTELLING_MOMENTS,
  type DesktopSafeArea,
  type MobileSafeArea,
} from './sobreScrollytellingData';

const MOBILE_QUERY = '(max-width: 767px)';

const subscribeToMobile = (onChange: () => void) => {
  const query = window.matchMedia(MOBILE_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

const getIsMobile = () => window.matchMedia(MOBILE_QUERY).matches;
const getServerIsMobile = () => false;

type StagePosition =
  | { origin: true }
  | { bottom: number }
  | { momentIndex: number; restoreFocus: boolean };

interface SobreStageFrameProps {
  containerRef: React.RefObject<HTMLElement | null>;
  prefersReducedMotion: boolean;
  activeMomentIdx: number;
  children: React.ReactNode;
}

// Measure against the old layout before the sticky and linear layouts swap.
class SobreStageFrame extends React.Component<SobreStageFrameProps, never, StagePosition | null> {
  getSnapshotBeforeUpdate(previous: SobreStageFrameProps): StagePosition | null {
    const { containerRef, prefersReducedMotion } = this.props;
    const stage = containerRef.current;
    if (!stage || previous.prefersReducedMotion === prefersReducedMotion) return null;

    const rect = stage.getBoundingClientRect();
    const origin = document.getElementById('about-origin');
    if (window.location.hash === '#about-origin' && origin) {
      const originTop = origin.getBoundingClientRect().top;
      const scrollMargin = Number.parseFloat(getComputedStyle(origin).scrollMarginTop);
      if (window.scrollY === 0 || Math.abs(originTop - scrollMargin) < 2) {
        return { origin: true };
      }
    }
    if (rect.bottom <= 0) return { bottom: rect.bottom };
    if (window.scrollY === 0 || rect.top >= window.innerHeight) return null;

    const articles = [...stage.querySelectorAll<HTMLElement>('[data-sobre-moment]')];
    const readingLine = window.innerHeight * 0.4;
    const focusedIndex = articles.findIndex((article) => article.contains(document.activeElement));
    const momentIndex = focusedIndex >= 0
      ? focusedIndex
      : previous.prefersReducedMotion
        ? Math.max(0, articles.findLastIndex((article) => article.getBoundingClientRect().top <= readingLine))
        : previous.activeMomentIdx;

    return { momentIndex, restoreFocus: stage.contains(document.activeElement) };
  }

  componentDidUpdate(_previous: SobreStageFrameProps, _state: never, position: StagePosition | null) {
    const { containerRef, prefersReducedMotion } = this.props;
    const stage = containerRef.current;
    if (!stage || !position) return;

    if ('origin' in position) {
      document.getElementById('about-origin')?.scrollIntoView({ behavior: 'instant' });
      return;
    }
    if ('bottom' in position) {
      window.scrollBy({ top: stage.getBoundingClientRect().bottom - position.bottom, behavior: 'instant' });
      return;
    }

    const { momentIndex, restoreFocus } = position;
    if (prefersReducedMotion) {
      stage.querySelectorAll<HTMLElement>('[data-sobre-moment]')[momentIndex]?.scrollIntoView({ behavior: 'instant' });
    } else {
      const moment = SOBRE_SCROLLYTELLING_MOMENTS[momentIndex];
      if (!moment) return;
      const progress = (moment.start + moment.end) / 2;
      const target = stage.getBoundingClientRect().top + (stage.offsetHeight - window.innerHeight) * progress;
      window.scrollBy({ top: target, behavior: 'instant' });
    }
    if (restoreFocus && (!stage.contains(document.activeElement) || document.activeElement?.closest('[inert]'))) {
      stage.focus({ preventScroll: true });
    }
  }

  render() {
    const { containerRef, prefersReducedMotion, children } = this.props;
    return (
      <section
        ref={containerRef}
        aria-labelledby="sobre-hero-heading"
        tabIndex={-1}
        className={`relative w-full border-b border-white/10 bg-void-black ${prefersReducedMotion ? '' : 'h-[600vh]'}`}
      >
        {children}
      </section>
    );
  }
}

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

function SobreFilm({ source, locale }: { source: string; locale: Locale }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasPlaybackError, setHasPlaybackError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    return () => video?.pause();
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }

    setHasPlaybackError(false);
    if (video.error) {
      video.src = source;
      video.load();
    } else if (!video.getAttribute('src')) {
      video.src = source;
    }
    void video.play().catch((error: unknown) => {
      if (video.isConnected && !(error instanceof DOMException && error.name === 'AbortError')) {
        setHasPlaybackError(true);
      }
    });
  };

  const labels = locale === 'pt'
    ? {
        play: 'Reproduzir filme',
        pause: 'Pausar filme',
        error: 'O filme não pôde ser reproduzido. Você pode tentar novamente.',
      }
    : {
        play: 'Play film',
        pause: 'Pause film',
        error: 'The film could not play. You can try again.',
      };

  return (
    <div className="relative col-span-full mx-auto w-full max-w-5xl">
      <div className="relative aspect-video w-full overflow-hidden bg-abyss-mid">
        <video
          id="sobre-film"
          ref={videoRef}
          poster={SOBRE_SCRUB_MEDIA.poster}
          preload="none"
          playsInline
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onError={() => {
            setIsPlaying(false);
            setHasPlaybackError(true);
          }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={togglePlayback}
          aria-controls="sobre-film"
          className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-ghost-cyan/40 px-5 py-2.5 text-sm font-semibold text-text-primary hover:bg-ghost-surface active:bg-ghost-cyan/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ghost-cyan"
        >
          {isPlaying ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
          {isPlaying ? labels.pause : labels.play}
        </button>
        {hasPlaybackError && <p role="status" className="text-small text-text-secondary">{labels.error}</p>}
      </div>
    </div>
  );
}

export function SobreScrollytellingStage() {
  const { locale } = useLocale();
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useSyncExternalStore(subscribeToMobile, getIsMobile, getServerIsMobile);
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeMomentIdx, setActiveMomentIdx] = useState(0);
  const [scrollPercent, setScrollPercent] = useState(0);

  const activeVideoSrc = isMobile
    ? SOBRE_SCRUB_MEDIA.mobileVideo
    : SOBRE_SCRUB_MEDIA.desktopVideo;

  useEffect(() => {
    if (prefersReducedMotion || !isMobile) return;
    const video = videoRef.current;
    if (!video) return;

    // Some mobile decoders need a brief play/pause before their first seek.
    const unlockVideo = () => {
      void video.play().then(() => video.pause()).catch(() => {
        // The frame can still be seekable if the browser rejects playback.
      });
    };

    window.addEventListener('touchstart', unlockVideo, { once: true, passive: true });
    return () => {
      window.removeEventListener('touchstart', unlockVideo);
      video.pause();
    };
  }, [activeVideoSrc, isMobile, prefersReducedMotion]);

  // Bidirectional scroll-to-video-time scrubbing with rAF lerp smoothing
  useEffect(() => {
    if (prefersReducedMotion) return;
    let rafId = 0;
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
    let currentProgress = computeTargetProgress();

    const tick = () => {
      const targetProgress = computeTargetProgress();
      const diff = targetProgress - currentProgress;
      currentProgress = Math.abs(diff) < 0.0004 ? targetProgress : currentProgress + diff * 0.16;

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

  return (
    <SobreStageFrame
      containerRef={containerRef}
      prefersReducedMotion={prefersReducedMotion}
      activeMomentIdx={activeMomentIdx}
    >
      {!prefersReducedMotion && (
        <div id="about-origin" aria-hidden="true" className="pointer-events-none absolute top-[33%] left-0 h-px w-px" />
      )}
      <div className={prefersReducedMotion ? 'pt-28 pb-16 md:pt-36 md:pb-24' : 'sticky top-0 h-screen w-full overflow-hidden bg-void-black'}>
        {!prefersReducedMotion && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${SOBRE_SCRUB_MEDIA.poster})` }}
            />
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
              onError={(event) => { event.currentTarget.hidden = true; }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-void-black/65 to-transparent" />
          </>
        )}

        <div className={`std-grid relative z-10 ${prefersReducedMotion ? 'gap-y-10 md:gap-y-14' : 'h-full'}`}>
          {SOBRE_SCROLLYTELLING_MOMENTS.map((moment, index) => {
            const isInactive = !prefersReducedMotion && index !== activeMomentIdx;
            const isHeroHeading = index === 0;
            const Heading = isHeroHeading ? 'h1' : 'h2';
            const placement = prefersReducedMotion
              ? 'col-span-full mx-auto w-full max-w-5xl scroll-mt-28 border-b border-white/10 pb-8 md:pb-10'
              : `col-span-4 md:col-span-8 row-start-1 col-start-1 flex flex-col justify-center ${getMobileSafeAreaClasses(moment.mobileSafeArea)} ${getDesktopSafeAreaClasses(moment.desktopSafeArea)} ${
                  isInactive
                    ? 'opacity-0 translate-y-3 pointer-events-none transition-[opacity,translate] duration-400 ease-out'
                    : 'opacity-100 translate-y-0 transition-[opacity,translate] duration-500 ease-out'
                }`;

            return (
              <React.Fragment key={moment.id}>
                <article
                  id={prefersReducedMotion && moment.id === 'o-olhar' ? 'about-origin' : undefined}
                  data-sobre-moment={moment.id}
                  aria-hidden={isInactive || undefined}
                  inert={isInactive || undefined}
                  className={placement}
                >
                  <div className={prefersReducedMotion ? '' : 'relative rounded-2xl border border-white/10 bg-void-black/72 p-5 shadow-[0_20px_60px_rgba(4,0,19,0.75)] backdrop-blur-md md:p-7'}>
                    <p className="text-micro-mono mb-3 text-ghost-cyan">{moment.eyebrow[locale]}</p>
                    <Heading
                      id={isHeroHeading ? 'sobre-hero-heading' : undefined}
                      className={`${isHeroHeading ? 'text-display leading-[1.06]' : 'text-h1 leading-[1.1]'} text-text-primary`}
                    >
                      <span>{moment.headlinePrefix[locale]}</span>
                      <span className="text-ghost-cyan">{moment.headlineAccent[locale]}</span>
                      {moment.headlineSuffix && <span>{moment.headlineSuffix[locale]}</span>}
                    </Heading>
                    <p className="text-body-editorial mt-4 max-w-xl text-text-editorial">{moment.microcopy[locale]}</p>
                    {moment.ctaLabel && (
                      <a
                        href="#o-que-eu-faco"
                        className="mt-6 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-blue-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ghost-cyan"
                      >
                        <span>{moment.ctaLabel[locale]}</span>
                        <ArrowDown className="size-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
                {prefersReducedMotion && isHeroHeading && <SobreFilm source={activeVideoSrc} locale={locale} />}
              </React.Fragment>
            );
          })}
        </div>

        {!prefersReducedMotion && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1 bg-white/10">
            <div
              className="h-full origin-left bg-linear-to-r from-brand-blue via-ghost-cyan to-pink-accent"
              style={{ scale: `${scrollPercent / 100} 1` }}
            />
          </div>
        )}
      </div>
    </SobreStageFrame>
  );
}
