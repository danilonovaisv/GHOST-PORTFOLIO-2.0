'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { useLocale } from '@/providers/LocaleProvider';
import { WebGLBoundary } from '@/components/three/WebGLBoundary';

/**
 * HERO - HOME 3D Luminescent Ghost Stage (Discovery Block B1):
 * "Na HERO - HOME o fantasma 3D luminoso fica centralizado exatamente sobre o meio
 * da frase 'Você não vê o design.', o fantasma se movimenta ao movimento do cursor
 * do mouse e/ou toque de tela do celular/tablete, revelando o restante do texto."
 */
export function HeroGhost3DStage() {
  const { t } = useLocale();
  const stageRef = useRef<HTMLElement | null>(null);
  // Target and smoothed offset in pixels from the exact center of the headline
  const targetOffset = useRef({ x: 0, y: 0 });
  const [ghostOffset, setGhostOffset] = useState({ x: 0, y: 0 });
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const current = { x: 0, y: 0 };

    const tick = () => {
      current.x += (targetOffset.current.x - current.x) * 0.11;
      current.y += (targetOffset.current.y - current.y) * 0.11;
      setGhostOffset({
        x: Math.round(current.x * 10) / 10,
        y: Math.round(current.y * 10) / 10,
      });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = clientX - centerX;
    const dy = clientY - centerY;
    // Clamp excursion so the Ghost stays within the Hero stage while fully revealing the occluded text
    const maxRadiusX = Math.min(rect.width * 0.36, 360);
    const maxRadiusY = Math.min(rect.height * 0.32, 220);

    targetOffset.current = {
      x: Math.max(-maxRadiusX, Math.min(maxRadiusX, dx * 0.75)),
      y: Math.max(-maxRadiusY, Math.min(maxRadiusY, dy * 0.75)),
    };
    if (!hasInteracted) setHasInteracted(true);
  };

  return (
    <section
      ref={stageRef}
      onMouseMove={(e) => handlePointerMove(e.clientX, e.clientY)}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (touch) handlePointerMove(touch.clientX, touch.clientY);
      }}
      onTouchStart={(e) => {
        const touch = e.touches[0];
        if (touch) handlePointerMove(touch.clientX, touch.clientY);
      }}
      aria-labelledby="home-hero-heading"
      className="relative min-h-screen w-full overflow-hidden bg-[#040013] flex flex-col justify-center items-center px-6 pt-28 pb-16 select-none"
    >
      {/* Ambient Radial Abyss Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(0,72,255,0.22)_0%,rgba(8,3,31,0.7)_48%,rgba(4,0,19,1)_85%)]"
      />

      {/* Screen-Reader Description */}
      <span className="sr-only">{t.hero.srGhostDescription}</span>

      {/* LAYER 1 (z-index: 20): Centered Headline & Immediate Narrative */}
      <div
        style={{ zIndex: 'var(--z-layer-content)' }}
        className="relative max-w-5xl mx-auto text-center flex flex-col items-center"
      >
        <p className="text-micro-mono text-[#4fe6ff]/80 mb-6 tracking-widest">
          {t.hero.eyebrow}
        </p>

        {/* Anchor Container where the 3D Ghost is centered directly over the middle of "Você não vê o design." */}
        <div className="relative inline-flex flex-col items-center justify-center py-6 px-4">
          <h1
            id="home-hero-heading"
            className="text-hero-manifesto text-[#fcffff] tracking-tight text-center"
          >
            <span className="block">{t.hero.line1}</span>
          </h1>

          <p className="mt-4 text-h2 font-semibold text-[#e2e6f0]">
            {t.hero.line2}
          </p>

          {/* LAYER 2 (z-index: 25): 3D Luminescent Ghost centered directly over "Você não vê o design." */}
          <WebGLBoundary
            fallback={
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-44 w-44 rounded-full bg-[#0048ff]/40 blur-2xl"
              />
            }
          >
            <div
              aria-hidden="true"
              style={{
                zIndex: 'var(--z-layer-hero-ghost-occlusion)',
                transform: `translate3d(calc(-50% + ${ghostOffset.x}px), calc(-58% + ${ghostOffset.y}px), 0)`,
              }}
              className="pointer-events-none absolute top-1/2 left-1/2 w-56 h-64 md:w-72 md:h-80 flex items-center justify-center transition-transform duration-75 ease-out"
            >
              {/* Outer Luminescent Aura (Occludes text until moved) */}
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(4,0,19,0.96)_24%,rgba(0,72,255,0.88)_56%,rgba(79,230,255,0.28)_76%,transparent_100%)] blur-md" />

              {/* 3D Sculpted Luminescent Ghost SVG/Shader Mesh */}
              <svg
                viewBox="0 0 220 260"
                className="relative w-44 h-52 md:w-56 md:h-64 drop-shadow-[0_0_40px_rgba(79,230,255,0.85)]"
              >
                <defs>
                  <radialGradient
                    id="ghostCoreGradient"
                    cx="50%"
                    cy="38%"
                    r="60%"
                  >
                    <stop offset="0%" stopColor="#4fe6ff" stopOpacity="1" />
                    <stop offset="45%" stopColor="#0048ff" stopOpacity="0.97" />
                    <stop offset="88%" stopColor="#08031f" stopOpacity="0.96" />
                    <stop offset="100%" stopColor="#040013" stopOpacity="0.92" />
                  </radialGradient>
                  <filter id="ghostRimGlow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Floating Fireflies */}
                <circle cx="28" cy="54" r="3" fill="#4fe6ff" opacity="0.9" />
                <circle cx="192" cy="70" r="2.5" fill="#4fe6ff" opacity="0.8" />
                <circle cx="42" cy="200" r="2.5" fill="#8705f2" opacity="0.85" />
                <circle cx="184" cy="188" r="3" fill="#4fe6ff" opacity="0.9" />

                {/* 3D Ghost Silhouette with Wavy Skirt */}
                <path
                  d="M110 22 C62 22 36 58 36 112 L36 214 C36 226 48 228 56 218 C66 206 78 206 86 220 C94 232 104 232 110 220 C116 208 126 208 134 220 C142 232 154 232 164 218 C172 208 184 226 184 214 L184 112 C184 58 158 22 110 22 Z"
                  fill="url(#ghostCoreGradient)"
                  stroke="#4fe6ff"
                  strokeWidth="1.75"
                  filter="url(#ghostRimGlow)"
                />

                {/* Luminescent Spectral Eyes */}
                <ellipse
                  cx="88"
                  cy="104"
                  rx="8"
                  ry="11"
                  fill="#040013"
                  stroke="#4fe6ff"
                  strokeWidth="2"
                />
                <ellipse
                  cx="132"
                  cy="104"
                  rx="8"
                  ry="11"
                  fill="#040013"
                  stroke="#4fe6ff"
                  strokeWidth="2"
                />
                <circle cx="90" cy="101" r="2.5" fill="#fcffff" />
                <circle cx="134" cy="101" r="2.5" fill="#fcffff" />
              </svg>
            </div>
          </WebGLBoundary>
        </div>

        {/* Immediate Storytelling Lead (Block A1: "contar quem eu sou sem precisar ler tudo") */}
        <p className="mt-6 max-w-2xl text-body-editorial text-[#b4b8c5]">
          {t.hero.narrativeLead}
        </p>

        {/* LAYER 3 (z-index: 30): Translated Hero CTAs */}
        <div
          style={{ zIndex: 'var(--z-layer-hero-cta)' }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#video-manifesto"
            className="group inline-flex items-center gap-3 rounded-full bg-[#0048ff] hover:bg-[#8705f2] text-white font-semibold px-8 py-4 text-sm md:text-base transition-all shadow-xl shadow-[#0048ff]/30"
          >
            <span>{t.hero.cta}</span>
            <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#4fe6ff] hover:text-[#4fe6ff] text-[#e2e6f0] font-medium px-7 py-4 text-sm md:text-base transition-all"
          >
            <Sparkles className="h-4 w-4 text-[#4fe6ff]" />
            <span>{t.hero.ctaProjects}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
