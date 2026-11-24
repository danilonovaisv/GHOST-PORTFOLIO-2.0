'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Briefcase,
  Tags,
  Image,
  FileText,
  Settings,
  Bot,
  Sparkles,
  ExternalLink,
  LogIn,
} from 'lucide-react';

const ADMIN_NAVIGATION = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/trabalhos', label: 'Trabalhos (CRUD)', icon: Briefcase },
  { href: '/admin/tags', label: 'Tags & Categorias', icon: Tags },
  { href: '/admin/midia', label: 'Mídia & Layout (R2)', icon: Image },
  { href: '/admin/landing-pages', label: 'Landing Pages (ALPA V3)', icon: FileText },
  { href: '/admin/settings', label: 'Configurações', icon: Settings },
  { href: '/admin/copy-agent', label: 'Copy Agent (IA)', icon: Bot },
  { href: '/admin/scene-generator', label: 'Scene Generator (IA)', icon: Sparkles },
] as const;

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen w-full bg-[#040013] text-[#fcffff] flex flex-col lg:flex-row">
      {/* Desktop Sidebar & Mobile Header */}
      <aside className="w-full lg:w-72 shrink-0 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#08031f] p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3 pb-6 mb-6 border-b border-white/10">
            <div>
              <p className="text-micro-mono text-[#4fe6ff]">[GHOST CMS v2.0]</p>
              <h1 className="text-lg font-bold text-white">
                Painel Administrativo
              </h1>
            </div>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs font-mono text-[#b4b8c5] hover:text-white"
            >
              <LogIn className="h-3.5 w-3.5" />
              Auth
            </Link>
          </div>

          <nav
            aria-label="Navegação do Admin"
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1.5"
          >
            {ADMIN_NAVIGATION.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/admin'
                  ? pathname === '/admin'
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs md:text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0048ff] text-white font-semibold'
                      : 'text-[#b4b8c5] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:flex flex-col gap-2 pt-6 border-t border-white/10">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center justify-between rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 px-4 py-2.5 text-xs font-mono text-[#4fe6ff]"
          >
            <span>Ir para o Site Público</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <p className="text-[11px] font-mono text-[#a1a3a3] px-1">
            danilo@portfoliodanilo.com • Role: owner
          </p>
        </div>
      </aside>

      {/* Main Protected Content Area */}
      <div className="flex-1 p-6 md:p-10 overflow-y-auto">{children}</div>
    </div>
  );
}
