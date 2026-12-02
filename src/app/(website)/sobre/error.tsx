'use client';

import React from 'react';
import Link from 'next/link';

export default function SobreError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen w-full bg-[#040013] text-[#fcffff] flex flex-col items-center justify-center px-6 text-center">
      <p className="text-micro-mono text-[#4fe6ff] mb-3">
        [GHOST RESILIENCE BOUNDARY · /SOBRE]
      </p>
      <h1 className="text-h1 text-white mb-4">
        Não foi possível carregar a experiência narrativa.
      </h1>
      <p className="text-body text-[#b4b8c5] max-w-md mb-8">
        {error.message || 'Nossa fronteira de resiliência isolou a falha.'}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-[#0048ff] hover:bg-[#2e85f2] px-6 py-3 text-sm font-semibold text-white transition-colors"
        >
          Tentar novamente
        </button>
        <Link
          href="/"
          className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-[#e2e6f0] hover:border-[#4fe6ff]"
        >
          Voltar para a Home
        </Link>
      </div>
    </div>
  );
}
