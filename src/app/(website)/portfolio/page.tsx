import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { PortfolioPageClient } from '@/components/portfolio/PortfolioPageClient';

export const metadata: Metadata = {
  title: 'Portfólio & Cases | Campanhas, Branding, Motion, IA & Tech',
  description:
    'Explore os 15 cases reais de Danilo Novais em Campanhas, Branding & Packings, Videos & Motions, Inteligência Artificial e Websites & Tech.',
};

export default function PortfolioPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full bg-[#040013] pt-36 text-center text-[#b4b8c5] font-mono text-sm">
          Carregando portfólio...
        </div>
      }
    >
      <PortfolioPageClient />
    </Suspense>
  );
}
