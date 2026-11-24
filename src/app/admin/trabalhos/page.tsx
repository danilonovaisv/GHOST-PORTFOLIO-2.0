'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Star, ExternalLink, Search } from 'lucide-react';
import { getAllProjects } from '@/lib/data/projects';
import { PORTFOLIO_CATEGORIES, type PortfolioCategoryId } from '@/config/i18n';
import type { ProjectRecord } from '@/lib/validation/content-schema';

/**
 * MODULE 4: TRABALHOS CRUD (/admin/trabalhos) per 04-ADMIN/trabalhos.md & Block D2:
 * - Filterable by the 6 new canonical categories + search
 * - Live toggles for `featuredOnHome` and `featuredOnPortfolio` (3-5 projects highlighted in random order)
 * - 16:9 & 1:1 R2 thumbnail previews
 */
export default function AdminTrabalhosPage() {
  const [projects, setProjects] = useState<ProjectRecord[]>([
    ...getAllProjects(),
  ]);
  const [categoryFilter, setCategoryFilter] =
    useState<PortfolioCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const toggleHomeFeatured = (id: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, featuredOnHome: !p.featuredOnHome } : p
      )
    );
  };

  const togglePortfolioFeatured = (id: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, featuredOnPortfolio: !p.featuredOnPortfolio }
          : p
      )
    );
  };

  const filtered = projects.filter((p) => {
    const matchesCat =
      categoryFilter === 'all' || p.category === categoryFilter;
    const matchesSearch =
      !searchQuery ||
      p.title.pt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.client.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const homeFeaturedCount = projects.filter((p) => p.featuredOnHome).length;
  const portfolioFeaturedCount = projects.filter(
    (p) => p.featuredOnPortfolio
  ).length;

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-micro-mono text-[#4fe6ff] mb-1">
            [MÓDULO 04 • TRABALHOS (CRUD PROJETOS)]
          </p>
          <h2 className="text-h1 text-white">Gestão de Projetos & Destaques</h2>
          <p className="text-sm text-[#b4b8c5] mt-1">
            Selecione os 3–5 projetos em destaque na Home ({homeFeaturedCount}{' '}
            ativos) e no Portfólio ({portfolioFeaturedCount} ativos) — exibidos
            em ordem aleatória a cada visita.
          </p>
        </div>
      </header>

      {/* Filters & Search Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 rounded-2xl bg-[#0b0d3a]/60 border border-white/10 p-4">
        <div className="flex flex-wrap gap-2">
          {PORTFOLIO_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors ${
                categoryFilter === cat.id
                  ? 'bg-[#0048ff] text-white font-bold'
                  : 'bg-white/5 text-[#b4b8c5] hover:text-white'
              }`}
            >
              {cat.label.pt}
            </button>
          ))}
        </div>

        <div className="relative min-w-[240px]">
          <Search className="h-4 w-4 text-[#a1a3a3] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por título ou cliente..."
            className="w-full rounded-xl bg-[#040013] border border-white/15 pl-10 pr-4 py-2 text-sm text-white placeholder-[#a1a3a3]/60 focus:outline-none focus:ring-2 focus:ring-[#4fe6ff]"
          />
        </div>
      </div>

      {/* ProjectsTable */}
      <div className="overflow-x-auto rounded-3xl border border-white/10 bg-[#08031f]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[11px] font-mono uppercase tracking-wider text-[#b4b8c5]">
              <th className="p-4">Thumb (16:9 / 1:1)</th>
              <th className="p-4">Projeto & Cliente</th>
              <th className="p-4">Categoria (6 Filtros)</th>
              <th className="p-4 text-center">Destaque Home</th>
              <th className="p-4 text-center">Destaque Portfólio</th>
              <th className="p-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-sm">
            {filtered.map((project) => (
              <tr
                key={project.id}
                className="hover:bg-white/[0.02] transition-colors"
              >
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <img
                      src={project.coverLandscapeUrl}
                      alt={project.title.pt}
                      className="h-12 w-20 rounded-lg object-cover border border-white/10"
                    />
                    <img
                      src={project.coverSquareUrl}
                      alt={project.title.pt}
                      className="h-12 w-12 rounded-lg object-cover border border-white/10 hidden sm:block"
                    />
                  </div>
                </td>
                <td className="p-4">
                  <p className="font-bold text-white">{project.title.pt}</p>
                  <p className="text-xs font-mono text-[#b4b8c5]">
                    {project.client} • {project.year} • /{project.slug}
                  </p>
                </td>
                <td className="p-4">
                  <span className="inline-block rounded-full bg-[#0048ff]/30 border border-[#0048ff] px-3 py-1 text-xs font-mono text-[#4fe6ff]">
                    {project.categoryLabel.pt}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <button
                    type="button"
                    onClick={() => toggleHomeFeatured(project.id)}
                    aria-pressed={project.featuredOnHome}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-mono transition-colors ${
                      project.featuredOnHome
                        ? 'bg-[#0048ff] text-white font-bold'
                        : 'bg-white/5 text-[#a1a3a3] hover:text-white'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {project.featuredOnHome ? 'Ativo' : 'Inativo'}
                  </button>
                </td>
                <td className="p-4 text-center">
                  <button
                    type="button"
                    onClick={() => togglePortfolioFeatured(project.id)}
                    aria-pressed={project.featuredOnPortfolio}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-mono transition-colors ${
                      project.featuredOnPortfolio
                        ? 'bg-[#0048ff] text-white font-bold'
                        : 'bg-white/5 text-[#a1a3a3] hover:text-white'
                    }`}
                  >
                    <Star className="h-3.5 w-3.5" />
                    {project.featuredOnPortfolio ? 'Ativo' : 'Inativo'}
                  </button>
                </td>
                <td className="p-4 text-right">
                  <Link
                    href={`/projects/${project.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#4fe6ff] hover:underline"
                  >
                    Ver Case
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
