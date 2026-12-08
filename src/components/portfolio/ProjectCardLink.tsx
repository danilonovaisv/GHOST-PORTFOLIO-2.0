'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useLocale } from '@/providers/LocaleProvider';
import type { ProjectRecord } from '@/lib/validation/content-schema';

interface ProjectCardLinkProps {
  project: ProjectRecord;
  isFeaturedHighlight?: boolean;
  className?: string;
}

/**
 * Semantic <a href="/projects/[slug]"> Card (Discovery Block D2):
 * - Native anchor for SEO & Cmd+Click
 * - True per-project category badge (fixes legacy BRAND & CAMPAIGNS bug)
 * - Desktop: Full metadata revealed on hover
 * - Mobile: Compact summary tag always visible in the card footer
 */
export function ProjectCardLink({
  project,
  isFeaturedHighlight = false,
  className = '',
}: ProjectCardLinkProps) {
  const { locale, t } = useLocale();

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group relative block overflow-hidden rounded-2xl bg-[#0b0d3a] border ${
        isFeaturedHighlight
          ? 'border-[#0048ff]/70 shadow-xl shadow-[#0048ff]/15'
          : 'border-white/10 hover:border-[#4fe6ff]/50'
      } transition-all duration-500 ${className}`}
    >
      {/* Image Cover Wrapper */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#040013]">
        <img
          src={project.coverLandscapeUrl}
          alt={project.title[locale]}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:-translate-y-0.5"
        />

        {/* Subtle Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#040013]/95 via-[#040013]/30 to-transparent opacity-60 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500" />

        {/* Featured Highlight Badge (if flagged in Admin) */}
        {isFeaturedHighlight && (
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#0048ff] px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-white shadow-md">
            <Sparkles className="h-3 w-3 text-[#4fe6ff]" />
            {t.portfolio.featuredBadge}
          </div>
        )}

        {/* Desktop Hover Overlay Metadata (Only on Hover on Desktop >= lg per Block D2) */}
        <div className="hidden lg:flex absolute inset-0 p-6 flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="flex items-center justify-between gap-3 mb-2">
            <span className="inline-block rounded-full bg-[#0048ff]/90 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-white">
              {project.categoryLabel[locale]}
            </span>
            <span className="text-xs font-mono text-[#b4b8c5]">
              {project.client} • {project.year}
            </span>
          </div>
          <h3 className="text-xl font-bold text-white leading-snug">
            {project.title[locale]}
          </h3>
          <p className="text-sm text-[#e2e6f0] line-clamp-2 mt-1">
            {project.subtitle[locale]}
          </p>
          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#4fe6ff]">
            {t.portfolio.viewCase}
            <ArrowUpRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1" />
          </div>
        </div>
      </div>

      {/* Mobile Compact Summary Tag in Footer (Block D2: "no mobile adicionar tag resumida no rodapé") */}
      <div className="flex lg:hidden items-center justify-between gap-2 px-4 py-3 bg-[#040013]/95 border-t border-white/10">
        <div className="min-w-0">
          <span className="block text-[10px] font-mono uppercase tracking-wider text-[#4fe6ff] truncate">
            {project.categoryLabel[locale]} • {project.client}
          </span>
          <h3 className="text-sm font-semibold text-white truncate">
            {project.title[locale]}
          </h3>
        </div>
        <ArrowUpRight className="h-4 w-4 text-[#0048ff] shrink-0" />
      </div>
    </Link>
  );
}
