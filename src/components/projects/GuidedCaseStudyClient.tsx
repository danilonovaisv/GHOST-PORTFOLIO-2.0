'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Play } from 'lucide-react';
import { useLocale } from '@/providers/LocaleProvider';
import type { ProjectRecord } from '@/lib/validation/content-schema';
import { ProjectCardLink } from '@/components/portfolio/ProjectCardLink';
import { SiteClosure } from '@/components/layout/SiteClosure';

interface GuidedCaseStudyClientProps {
  project: ProjectRecord;
  relatedProjects: ProjectRecord[];
}

/**
 * GUIDED EDITORIAL CASE STUDY (/projects/[slug]) (Discovery Block E1):
 * 1. Guided Editorial Narrative Structure (Desafio -> Papel & Direção -> Criação/Execução -> Entrega/Impacto)
 * 2. Prevents simultaneous multi-video autoplay (single active media player on demand)
 * 3. Includes "Próximo Case / Projetos Relacionados" bottom navigation block
 */
export function GuidedCaseStudyClient({
  project,
  relatedProjects,
}: GuidedCaseStudyClientProps) {
  const { locale, t } = useLocale();
  // Guarantees only ONE video/iframe can ever play at a time (fixes simultaneous autoplay collision)
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const editorialStages = [
    {
      id: 'stage-challenge',
      label: t.caseStudy.stageChallenge,
      content: project.narrative.challenge[locale],
    },
    {
      id: 'stage-role',
      label: t.caseStudy.stageRole,
      content: project.narrative.roleAndDirection[locale],
    },
    {
      id: 'stage-execution',
      label: t.caseStudy.stageExecution,
      content: project.narrative.creationAndExecution[locale],
    },
    {
      id: 'stage-delivery',
      label: t.caseStudy.stageDelivery,
      content: project.narrative.deliveryAndImpact[locale],
    },
  ];

  return (
    <div className="w-full bg-[#040013] text-[#fcffff] pt-32">
      <article className="max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16 pb-24">
        {/* Back to Portfolio Link */}
        <div className="mb-8">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#4fe6ff] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.caseStudy.backToPortfolio}
          </Link>
        </div>

        {/* Case Header */}
        <header className="max-w-4xl mb-14 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#0048ff] px-4 py-1 text-xs font-mono uppercase tracking-wider text-white">
              {project.categoryLabel[locale]}
            </span>
            <span className="text-xs font-mono uppercase tracking-wider text-[#b4b8c5]">
              {project.client} • {project.year}
            </span>
          </div>

          <h1 className="text-display text-white">{project.title[locale]}</h1>
          <p className="text-body-editorial text-[#e2e6f0]">
            {project.subtitle[locale]}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-xs font-mono text-[#b4b8c5]"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* Hero Full-Bleed Cover */}
        <div className="mb-20 overflow-hidden rounded-3xl border border-white/10 bg-[#0b0d3a] aspect-video">
          <img
            src={project.coverLandscapeUrl}
            alt={project.title[locale]}
            className="h-full w-full object-cover"
          />
        </div>

        {/* GUIDED 4-STAGE EDITORIAL NARRATIVE (Owner Block E1) */}
        <section
          aria-label="Narrativa Editorial do Case"
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20"
        >
          {editorialStages.map((stage) => (
            <div
              key={stage.id}
              className="rounded-3xl bg-[#0b0d3a]/60 border border-white/10 p-8 md:p-10 space-y-4"
            >
              <h2 className="text-sm font-mono uppercase tracking-wider text-[#4fe6ff]">
                {stage.label}
              </h2>
              <p className="text-body-editorial text-[#e2e6f0]">
                {stage.content}
              </p>
            </div>
          ))}
        </section>

        {/* VISUAL GALLERY & SINGLE-ACTIVE VIDEO CONTROLLER (No Simultaneous Autoplay) */}
        <section aria-label="Galeria de Mídia do Projeto" className="space-y-10">
          {project.gallery.map((media) => (
            <figure
              key={media.id}
              className="overflow-hidden rounded-3xl border border-white/10 bg-[#08031f]"
            >
              {media.type === 'image' && (
                <img
                  src={media.url}
                  alt={media.caption?.[locale] ?? project.title[locale]}
                  loading="lazy"
                  className="w-full h-auto object-cover"
                />
              )}

              {media.type === 'video' && (
                <video
                  src={media.url}
                  poster={media.posterUrl}
                  controls
                  playsInline
                  preload="metadata"
                  onPlay={() => setActiveVideoId(media.id)}
                  className="w-full aspect-video object-cover"
                />
              )}

              {media.type === 'youtube' && (
                <div className="relative aspect-video w-full bg-[#040013]">
                  {activeVideoId === media.id ? (
                    <iframe
                      src={media.url.replace('autoplay=1', 'autoplay=0')}
                      title={project.title[locale]}
                      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveVideoId(media.id)}
                      className="group relative h-full w-full flex items-center justify-center"
                    >
                      <img
                        src={media.posterUrl ?? project.coverLandscapeUrl}
                        alt={project.title[locale]}
                        className="absolute inset-0 h-full w-full object-cover opacity-65"
                      />
                      <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-[#0048ff] group-hover:bg-[#8705f2] px-6 py-3 text-sm font-semibold text-white shadow-xl transition-colors">
                        <Play className="h-4 w-4" />
                        Reproduzir Vídeo
                      </span>
                    </button>
                  )}
                </div>
              )}

              {media.caption && (
                <figcaption className="p-4 text-xs font-mono text-[#b4b8c5] border-t border-white/10">
                  {media.caption[locale]}
                </figcaption>
              )}
            </figure>
          ))}
        </section>

        {/* NEXT CASE / RELATED PROJECTS NAVIGATION (Owner Block E1) */}
        <section
          aria-labelledby="next-cases-heading"
          className="mt-24 pt-16 border-t border-white/10"
        >
          <div className="mb-10">
            <p className="text-micro-mono text-[#4fe6ff] mb-2">
              {t.caseStudy.nextCasesEyebrow}
            </p>
            <h2 id="next-cases-heading" className="text-h1 text-white">
              {t.caseStudy.nextCasesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((related) => (
              <ProjectCardLink key={related.id} project={related} />
            ))}
          </div>
        </section>
      </article>

      <SiteClosure showBrandStrip={false} showContactSection={true} />
    </div>
  );
}
