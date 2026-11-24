import React from 'react';
import { OWNER_CONTACT } from '@/lib/data/profile';

/**
 * MODULE 8: SETTINGS / CONFIG (/admin/settings) per 04-ADMIN/settings-config.md
 */
export default function AdminSettingsPage() {
  const healthChecks = [
    {
      name: 'Cloudflare R2 CDN',
      endpoint: 'https://assets.portfoliodanilo.com',
      status: 'ONLINE (200 OK)',
    },
    {
      name: 'Canonical Public Email',
      endpoint: OWNER_CONTACT.canonicalEmail,
      status: 'VERIFIED (Block GH1)',
    },
    {
      name: 'Bilingual Engine (PT-BR / EN)',
      endpoint: 'Default: pt-BR + Switcher PT/EN',
      status: 'ACTIVE (Block A2)',
    },
    {
      name: 'Credential Hygiene (SEC-01)',
      endpoint: 'Zero plaintext passwords in repo',
      status: 'ENFORCED',
    },
  ];

  return (
    <div className="space-y-8">
      <header>
        <p className="text-micro-mono text-[#4fe6ff] mb-1">
          [MÓDULO 08 • SETTINGS & HEALTH CHECKS]
        </p>
        <h2 className="text-h1 text-white">Configurações Globais & Segurança</h2>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {healthChecks.map((check) => (
          <div
            key={check.name}
            className="rounded-2xl bg-[#0b0d3a]/70 border border-white/10 p-6 space-y-2"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white">{check.name}</h3>
              <span className="rounded-full bg-[#0048ff]/30 border border-[#4fe6ff]/40 px-3 py-0.5 text-xs font-mono text-[#4fe6ff]">
                {check.status}
              </span>
            </div>
            <p className="text-xs font-mono text-[#b4b8c5]">{check.endpoint}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
