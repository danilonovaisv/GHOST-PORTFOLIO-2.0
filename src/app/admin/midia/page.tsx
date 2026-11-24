import React from 'react';
import { OWNER_CONTACT, R2_MEDIA_ASSETS } from '@/lib/data/profile';
import { getAllProjects } from '@/lib/data/projects';

/**
 * MODULE 6: MÍDIA & LAYOUT (/admin/midia) per 04-ADMIN/midia.md
 */
export default function AdminMidiaPage() {
  const projects = getAllProjects();

  const keySystemAssets = [
    {
      key: 'home.video.manifesto.desk',
      role: 'hero',
      bucket: 'site-assets',
      url: R2_MEDIA_ASSETS.homeManifestoDesktopVideo,
    },
    {
      key: 'home.video.second_impact.desk',
      role: 'hero (2º Vídeo Home Pós-Bento)',
      bucket: 'site-assets',
      url: R2_MEDIA_ASSETS.homeSecondImpactVideo,
    },
    {
      key: 'about.portrait.editorial_ghost',
      role: 'hero (Retrato Editorial /sobre)',
      bucket: 'site-assets',
      url: R2_MEDIA_ASSETS.aboutEditorialPortrait,
    },
    {
      key: 'global.cv.danilo_novais_pdf',
      role: 'file (Currículo PDF Footer & /sobre)',
      bucket: 'site-assets',
      url: OWNER_CONTACT.cvPdfUrl,
    },
  ];

  return (
    <div className="space-y-8">
      <header>
        <p className="text-micro-mono text-[#4fe6ff] mb-1">
          [MÓDULO 06 • MÍDIA & LAYOUT (CLOUDFLARE R2 CDN)]
        </p>
        <h2 className="text-h1 text-white">Galeria de Assets (`site_assets`)</h2>
        <p className="text-sm text-[#b4b8c5] mt-1">
          Assets servidos via `https://assets.portfoliodanilo.com` (Zero Egress)
          com roles `hero`, `thumbnail`, `logo` e `file`.
        </p>
      </header>

      <section className="space-y-4">
        <h3 className="text-h3 text-white">Assets Globais & Novos Slots 2.0</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {keySystemAssets.map((asset) => (
            <div
              key={asset.key}
              className="rounded-2xl bg-[#0b0d3a]/70 border border-white/10 p-5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-[#4fe6ff]">
                  {asset.key}
                </span>
                <span className="rounded-full bg-[#0048ff]/30 px-2.5 py-0.5 text-[11px] font-mono text-white">
                  {asset.role}
                </span>
              </div>
              <p className="text-xs font-mono text-[#b4b8c5] break-all">
                {asset.url}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-h3 text-white">
          Thumbnails de Projetos (`portfolio-media` • 15 Cases)
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {projects.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl overflow-hidden border border-white/10 bg-[#08031f]"
            >
              <img
                src={p.coverLandscapeUrl}
                alt={p.title.pt}
                className="aspect-video w-full object-cover"
              />
              <div className="p-3">
                <p className="text-xs font-semibold text-white truncate">
                  {p.client}
                </p>
                <p className="text-[10px] font-mono text-[#4fe6ff] truncate">
                  /{p.slug}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
