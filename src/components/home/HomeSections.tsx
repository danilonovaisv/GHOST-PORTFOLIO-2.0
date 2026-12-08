'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Volume2,
  VolumeX,
  Sparkles,
  Shuffle,
} from 'lucide-react';
import { useLocale } from '@/providers/LocaleProvider';
import { R2_MEDIA_ASSETS } from '@/lib/data/profile';
import {
  getHomeFeaturedProjects,
  shuffleProjectsWithSeed,
} from '@/lib/data/projects';
import type { ProjectRecord } from '@/lib/validation/content-schema';

/**
 * 1. VIDEO MANIFESTO SECTION (Preserved in canonical sequence after Hero)
 */
export function VideoManifestoSection() {
  const { t } = useLocale();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (!entry.isIntersecting) {
          videoEl.muted = true;
          setIsMuted(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(videoEl);
    return () => observer.disconnect();
  }, []);

  const toggleMute = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.muted = !videoEl.muted;
    setIsMuted(videoEl.muted);
  };

  return (
    <section
      id="video-manifesto"
      aria-label={t.home.manifestoTitle}
      className="relative w-full aspect-video max-h-[88vh] overflow-hidden bg-[#040013] border-y border-white/10"
    >
      <video
        ref={videoRef}
        src={R2_MEDIA_ASSETS.homeManifestoDesktopVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="h-full w-full object-cover"
      />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_70%_30%,rgba(4,0,19,0)_0%,rgba(4,0,19,0.55)_70%,rgba(4,0,19,0.82)_100%)]" />

      <div className="absolute bottom-6 left-6 right-6 md:bottom-12 md:left-12 md:right-12 flex items-end justify-between gap-4">
        <div>
          <p className="text-micro-mono text-[#4fe6ff] mb-1">
            {t.home.manifestoSubtitle}
          </p>
          <h2 className="text-h2 text-white font-bold">
            {t.home.manifestoTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Ativar áudio' : 'Silenciar áudio'}
          className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-[#040013]/85 border border-white/20 text-white hover:border-[#4fe6ff] transition-colors"
        >
          {isMuted ? (
            <VolumeX className="h-5 w-5" />
          ) : (
            <Volume2 className="h-5 w-5 text-[#4fe6ff]" />
          )}
        </button>
      </div>
    </section>
  );
}

/**
 * 2. PORTFOLIO SHOWCASE STRIPES SECTION (Home)
 */
export function HomePortfolioShowcaseSection() {
  const { locale, t } = useLocale();

  return (
    <section
      aria-labelledby="home-showcase-heading"
      className="w-full bg-[#040013] py-20 md:py-28"
    >
      <div className="max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <span className="text-micro-mono text-[#0048ff]">
            {t.home.showcaseEyebrow}
          </span>
          <h2 id="home-showcase-heading" className="text-display">
            <span className="text-white">{t.home.showcaseTitleWhite} </span>
            <span className="text-[#0048ff]">{t.home.showcaseTitleBlue}</span>
          </h2>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {R2_MEDIA_ASSETS.showcaseStripes.map((stripe) => (
            <Link
              key={stripe.id}
              href={`/portfolio?category=${stripe.id}`}
              className="group flex flex-col md:flex-row md:items-center justify-between gap-6 py-8 md:py-10 transition-colors hover:bg-white/[0.02] px-4 rounded-2xl"
            >
              <div className="flex items-center gap-6">
                <div className="hidden lg:block h-24 w-44 overflow-hidden rounded-xl border border-white/10 bg-[#0b0d3a] shrink-0">
                  <img
                    src={stripe.thumbUrl}
                    alt={stripe.title[locale]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-h1 font-bold text-white group-hover:text-[#4fe6ff] transition-colors">
                  {stripe.title[locale]}
                </h3>
              </div>

              <span className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-[#0048ff] group-hover:bg-[#8705f2] text-white transition-all">
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-12" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-[#0048ff] bg-[#0048ff]/10 hover:bg-[#0048ff] text-white font-semibold px-8 py-4 text-sm transition-colors"
          >
            {t.home.showcaseCta}
          </a>
        </div>
      </div>
    </section>
  );
}

/**
 * 3. FEATURED PROJECTS BENTO GRID (Discovery Block D2:
 * 3-5 featured projects selected in Admin, randomized order on load)
 */
const BENTO_CLASSES = [
  'lg:col-span-5 min-h-[420px]',
  'lg:col-span-7 min-h-[420px]',
  'lg:col-span-12 min-h-[380px]',
  'lg:col-span-7 min-h-[360px]',
  'lg:col-span-5 min-h-[360px]',
] as const;

export function HomeFeaturedProjectsBento() {
  const { locale, t } = useLocale();
  const baseFeatured = useMemo(() => getHomeFeaturedProjects(), []);
  const [featuredList, setFeaturedList] =
    useState<ProjectRecord[]>(baseFeatured);

  useEffect(() => {
    // Randomize order of the 3-5 Admin-selected featured cards on each client visit (Block D2)
    const frameId = window.requestAnimationFrame(() => {
      const randomSeed = Math.floor(Math.random() * 100000) + 1;
      setFeaturedList(shuffleProjectsWithSeed(baseFeatured, randomSeed));
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [baseFeatured]);

  const handleManualReshuffle = () => {
    const randomSeed = Math.floor(Math.random() * 100000) + 1;
    setFeaturedList(shuffleProjectsWithSeed(baseFeatured, randomSeed));
  };

  return (
    <section
      aria-labelledby="home-featured-heading"
      className="w-full bg-[#040013] py-20 md:py-28"
    >
      <div className="max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-micro-mono text-[#4fe6ff] mb-2">
              {t.home.featuredEyebrow}
            </p>
            <h2 id="home-featured-heading" className="text-h1 text-white">
              {t.home.featuredTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleManualReshuffle}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#4fe6ff] px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#b4b8c5] hover:text-white transition-colors"
          >
            <Shuffle className="h-3.5 w-3.5 text-[#4fe6ff]" />
            Ordem Aleatória ({featuredList.length} Destaques)
          </button>
        </div>

        {/* 12-Col Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {featuredList.slice(0, 5).map((project, idx) => {
            const bentoClass =
              BENTO_CLASSES[idx % BENTO_CLASSES.length] ?? 'lg:col-span-6';

            return (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className={`group relative overflow-hidden rounded-3xl bg-[#0b0d3a] border border-white/10 hover:border-[#0048ff] flex flex-col justify-between p-6 md:p-8 transition-all duration-500 ${bentoClass}`}
              >
                <img
                  src={project.coverLandscapeUrl}
                  alt={project.title[locale]}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-65 group-hover:opacity-80 transition-all duration-700 group-hover:-translate-y-0.5"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040013] via-[#040013]/45 to-transparent" />

                {/* Top Badges */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0048ff] px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-white">
                    <Sparkles className="h-3 w-3 text-[#4fe6ff]" />
                    {project.categoryLabel[locale]}
                  </span>
                  <span className="rounded-full bg-[#040013]/80 backdrop-blur-md border border-white/10 px-3 py-1 text-xs font-mono text-[#e2e6f0]">
                    {project.client} • {project.year}
                  </span>
                </div>

                {/* Bottom Title & Hover Description */}
                <div className="relative z-10 mt-16">
                  <h3 className="text-h2 font-bold text-white group-hover:text-[#4fe6ff] transition-colors">
                    {project.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm md:text-base text-[#e2e6f0] max-w-2xl line-clamp-2">
                    {project.subtitle[locale]}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom CTA to Full Portfolio */}
        <div className="mt-10 rounded-3xl bg-[#0b0d3a]/60 border border-white/10 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-h2 text-white font-bold">
              {t.home.featuredCtaHeadline}
            </h3>
            <p className="text-body text-[#b4b8c5] mt-1">
              15 cases reais em Campanhas, Branding & Packings, Videos &
              Motions, Inteligência Artificial e Websites & Tech.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-[#0048ff] hover:bg-[#8705f2] text-white font-semibold px-8 py-4 text-sm transition-colors shrink-0"
          >
            {t.home.featuredCtaButton}
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * 4. NEW 2ND VISUAL IMPACT VIDEO SECTION (Discovery Block F1 & GH1:
 * Added immediately after Featured Projects Bento Grid, coexisting with Shader Section)
 */
export function HomeSecondImpactVideoSection() {
  const { t } = useLocale();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  return (
    <section
      aria-labelledby="home-second-video-heading"
      className="w-full bg-[#040013] py-12 md:py-20"
    >
      <div className="max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="mb-8">
          <p className="text-micro-mono text-[#4fe6ff] mb-2">
            {t.home.impactVideoEyebrow}
          </p>
          <h2 id="home-second-video-heading" className="text-h1 text-white">
            {t.home.impactVideoTitle}
          </h2>
          <p className="text-body-editorial text-[#b4b8c5] mt-2 max-w-2xl">
            {t.home.impactVideoSubtitle}
          </p>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-[#0048ff]/40 bg-[#08031f] shadow-2xl shadow-[#0048ff]/15">
          <video
            ref={videoRef}
            src={R2_MEDIA_ASSETS.homeSecondImpactVideo}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040013]/80 via-transparent to-transparent" />

          <button
            type="button"
            onClick={() => {
              if (!videoRef.current) return;
              videoRef.current.muted = !videoRef.current.muted;
              setIsMuted(videoRef.current.muted);
            }}
            aria-label={isMuted ? 'Ativar áudio' : 'Silenciar áudio'}
            className="absolute bottom-6 right-6 inline-flex items-center justify-center h-12 w-12 rounded-full bg-[#040013]/85 border border-white/20 text-white hover:border-[#4fe6ff] transition-colors"
          >
            {isMuted ? (
              <VolumeX className="h-5 w-5" />
            ) : (
              <Volume2 className="h-5 w-5 text-[#4fe6ff]" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

/**
 * 5. INTERACTIVE SHADER SECTION (Coexists after the 2nd Visual Impact Video per Block GH1)
 */
export function HomeShaderSection() {
  const { t } = useLocale();

  return (
    <section
      aria-labelledby="home-shader-heading"
      className="relative w-full overflow-hidden bg-[#040013] py-24 md:py-32 border-t border-white/10"
    >
      {/* Procedural Spectral Lines Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 bg-[repeating-linear-gradient(180deg,transparent_0px,transparent_18px,rgba(0,72,255,0.22)_19px,rgba(79,230,255,0.15)_20px)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(135,5,242,0.22)_0%,rgba(0,72,255,0.16)_45%,rgba(4,0,19,0.95)_80%)]"
      />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <p className="text-micro-mono text-[#4fe6ff] mb-4">
          {t.home.shaderEyebrow}
        </p>
        <h2
          id="home-shader-heading"
          className="text-h1 text-white font-extrabold"
        >
          {t.home.shaderTitle}
        </h2>
      </div>
    </section>
  );
}
