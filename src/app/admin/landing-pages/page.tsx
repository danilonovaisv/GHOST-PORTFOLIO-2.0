import React from 'react';
import Link from 'next/link';
import { getAllProjects } from '@/lib/data/projects';

/**
 * MODULE 7: LANDING PAGES ALPA V3 (/admin/landing-pages) per 04-ADMIN/landing-pages.md & Block E1
 */
export default function AdminLandingPagesPage() {
  const projects = getAllProjects();

  return (
    <div className="space-y-8">
      <header>
        <p className="text-micro-mono text-[#4fe6ff] mb-1">
          [MÓDULO 07 • LANDING PAGES (ALPA V3 & ESTRUTURA EDITORIAL GUIADA)]
        </p>
        <h2 className="text-h1 text-white">
          Editor de Case Studies (`/projects/[slug]`)
        </h2>
        <p className="text-sm text-[#b4b8c5] mt-1">
          Todos os 15 cases utilizam a estrutura editorial guiada (01. Desafio →
          02. Papel & Direção → 03. Criação/Execução → 04. Entrega/Impacto) com
          trava contra autoplay simultâneo e navegação de Próximo Case.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((project) => (
          <div
            key={project.id}
            className="rounded-2xl bg-[#0b0d3a]/60 border border-white/10 p-6 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="rounded-full bg-[#0048ff] px-3 py-0.5 text-[11px] font-mono text-white">
                  ALPA V3 • Editorial Guiado
                </span>
                <span className="text-xs font-mono text-[#4fe6ff]">
                  {project.categoryLabel.pt}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">
                {project.title.pt}
              </h3>
              <p className="text-xs text-[#b4b8c5] mt-1">
                {project.subtitle.pt}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <span className="text-[#a1a3a3]">
                {project.gallery.length} blocos de mídia
              </span>
              <Link
                href={`/projects/${project.slug}`}
                target="_blank"
                className="text-[#4fe6ff] hover:underline"
              >
                Abrir página pública →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
