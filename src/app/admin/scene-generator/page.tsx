'use client';

import React, { useState } from 'react';

/**
 * MODULE 10: SCENE GENERATOR (/admin/scene-generator) per 04-ADMIN/scene-generator.md
 */
export default function AdminSceneGeneratorPage() {
  const [ratio, setRatio] = useState<'16:9' | '1:1' | '9:16' | '4:5'>('16:9');
  const [batch, setBatch] = useState(2);

  return (
    <div className="space-y-8 max-w-3xl">
      <header>
        <p className="text-micro-mono text-[#4fe6ff] mb-1">
          [MÓDULO 10 • SCENE GENERATOR (DALL-E 3 / R2 OUTPUT)]
        </p>
        <h2 className="text-h1 text-white">Gerador de Cenas & Variações Visuais</h2>
        <p className="text-sm text-[#b4b8c5] mt-1">
          Geração assistida de atmosferas e key visuals em múltiplos aspect
          ratios (`1:1`, `16:9`, `9:16`, `4:5`) com salvamento direto no bucket
          Cloudflare R2.
        </p>
      </header>

      <div className="rounded-3xl bg-[#0b0d3a]/60 border border-white/10 p-6 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono uppercase text-[#b4b8c5] mb-2">
              Aspect Ratio
            </label>
            <select
              value={ratio}
              onChange={(e) =>
                setRatio(e.target.value as '16:9' | '1:1' | '9:16' | '4:5')
              }
              className="w-full rounded-xl bg-[#040013] border border-white/15 px-4 py-3 text-white"
            >
              <option value="16:9">16:9 (Widescreen / Cover)</option>
              <option value="1:1">1:1 (Square / Mobile Card)</option>
              <option value="9:16">9:16 (Vertical Reels)</option>
              <option value="4:5">4:5 (Editorial Portrait)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-[#b4b8c5] mb-2">
              Batch (1–4 Variações)
            </label>
            <input
              type="number"
              min={1}
              max={4}
              value={batch}
              onChange={(e) => setBatch(Number(e.target.value))}
              className="w-full rounded-xl bg-[#040013] border border-white/15 px-4 py-3 text-white"
            />
          </div>
        </div>

        <p className="text-xs font-mono text-[#4fe6ff]">
          Output Path R2: site-assets/admin/scene-generator/outputs/ ({ratio} •{' '}
          {batch}x HD)
        </p>
      </div>
    </div>
  );
}
