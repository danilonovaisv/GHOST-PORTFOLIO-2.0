import React from 'react';
import { PORTFOLIO_CATEGORIES } from '@/config/i18n';
import { getAllProjects } from '@/lib/data/projects';

/**
 * MODULE 5: TAGS (/admin/tags) per 04-ADMIN/tags.md & Block D1 (6 Canonical Categories)
 */
export default function AdminTagsPage() {
  const projects = getAllProjects();

  return (
    <div className="space-y-8">
      <header>
        <p className="text-micro-mono text-[#4fe6ff] mb-1">
          [MÓDULO 05 • TAGS & CATEGORIAS]
        </p>
        <h2 className="text-h1 text-white">
          Taxonomia Canônica (6 Filtros PT/EN)
        </h2>
        <p className="text-sm text-[#b4b8c5] mt-1">
          Categorias oficiais definidas no Discovery (Bloco D1) sincronizadas
          com a galeria pública de `/portfolio`.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PORTFOLIO_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
          const count = projects.filter((p) => p.category === cat.id).length;

          return (
            <div
              key={cat.id}
              className="rounded-2xl bg-[#0b0d3a]/70 border border-white/10 p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#4fe6ff]">
                  slug: {cat.id}
                </span>
                <h3 className="text-xl font-bold text-white mt-1">
                  {cat.label.pt}
                </h3>
                <p className="text-xs font-mono text-[#b4b8c5] mt-1">
                  EN: {cat.label.en}
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-[#e2e6f0]">{count} cases vinculados</span>
                <span className="rounded-full bg-[#0048ff]/30 px-2.5 py-0.5 text-[#4fe6ff]">
                  category
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
