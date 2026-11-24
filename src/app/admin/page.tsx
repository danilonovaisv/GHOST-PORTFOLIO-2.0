import React from 'react';
import Link from 'next/link';
import { Briefcase, Tags, Sparkles, Star, ArrowUpRight } from 'lucide-react';
import {
  getAllProjects,
  getHomeFeaturedProjects,
  getPortfolioFeaturedProjects,
} from '@/lib/data/projects';
import { PORTFOLIO_CATEGORIES } from '@/config/i18n';

/**
 * MODULE 3: DASHBOARD (/admin) — 4 Canonical StatCards per 04-ADMIN/dashboard.md:
 * 1. Total de Projetos
 * 2. Total de Tags
 * 3. Destaque na Home (3-5 randomized highlights)
 * 4. Destaque no Portfólio (3-5 randomized highlights)
 */
export default function AdminDashboardPage() {
  const projects = getAllProjects();
  const homeFeatured = getHomeFeaturedProjects();
  const portfolioFeatured = getPortfolioFeaturedProjects();
  const totalTags = PORTFOLIO_CATEGORIES.length - 1 + 12;

  const statCards = [
    {
      label: 'Total de Projetos',
      value: projects.length,
      description: 'Cases publicados com assets Cloudflare R2',
      href: '/admin/trabalhos',
      actionLabel: 'Gerenciar',
      icon: Briefcase,
    },
    {
      label: 'Total de Tags & Categorias',
      value: totalTags,
      description: '6 filtros principais + disciplinas e indústrias',
      href: '/admin/tags',
      actionLabel: 'Gerenciar',
      icon: Tags,
    },
    {
      label: 'Destaque na Home (Ordem Aleatória)',
      value: homeFeatured.length,
      description: '3–5 projetos exibidos no Bento Grid da Home',
      href: '/admin/trabalhos?filter=featured-home',
      actionLabel: 'Configurar',
      icon: Sparkles,
    },
    {
      label: 'Destaque no Portfólio (Ordem Aleatória)',
      value: portfolioFeatured.length,
      description: '3–5 projetos destacados no topo de /portfolio',
      href: '/admin/trabalhos?filter=featured-portfolio',
      actionLabel: 'Configurar',
      icon: Star,
    },
  ];

  return (
    <div className="space-y-10">
      <header>
        <p className="text-micro-mono text-[#4fe6ff] mb-1">
          [MÓDULO 03 • DASHBOARD OPERACIONAL]
        </p>
        <h2 className="text-h1 text-white">Visão Geral do Portfólio 2.0</h2>
        <p className="text-body text-[#b4b8c5] mt-1">
          Controle centralizado de projetos, destaques com ordem aleatória,
          categorias, mídia Cloudflare R2 e agentes de IA.
        </p>
      </header>

      {/* 2x2 Grid of Canonical StatCards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-3xl bg-[#0b0d3a]/70 border border-white/10 p-7 flex flex-col justify-between gap-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#b4b8c5]">
                    {card.label}
                  </span>
                  <p className="text-5xl font-extrabold text-white mt-2">
                    {card.value}
                  </p>
                  <p className="text-sm text-[#e2e6f0]/80 mt-2">
                    {card.description}
                  </p>
                </div>
                <div className="h-12 w-12 rounded-2xl bg-[#0048ff]/20 border border-[#0048ff]/40 flex items-center justify-center text-[#4fe6ff]">
                  <Icon className="h-6 w-6" />
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <Link
                  href={card.href}
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#4fe6ff] hover:underline"
                >
                  {card.actionLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
