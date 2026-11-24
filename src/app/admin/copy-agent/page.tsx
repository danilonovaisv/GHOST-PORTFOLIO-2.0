'use client';

import React, { useState } from 'react';

/**
 * MODULE 9: COPY AGENT (/admin/copy-agent) per 04-ADMIN/copy-agent.md
 */
export default function AdminCopyAgentPage() {
  const [projectName, setProjectName] = useState('');
  const [brief, setBrief] = useState('');
  const [generated, setGenerated] = useState('');

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setGenerated(
      `### 01. Contexto & Desafio\n${projectName}: ${brief}\n\n### 02. Papel & Direção Criativa\nDireção Criativa, estratégia visual e supervisão de execução multicanal.\n\n### 03. Criação & Execução\nDesenvolvimento de sistema visual proprietário dentro da estética Ghost Design.\n\n### 04. Entrega & Impacto\nEntrega validada com consistência estética, clareza de mensagem e alto impacto.`
    );
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <header>
        <p className="text-micro-mono text-[#4fe6ff] mb-1">
          [MÓDULO 09 • COPY AGENT (GPT-4O EDITORIAL ASSISTANT)]
        </p>
        <h2 className="text-h1 text-white">Gerador de Narrativa Editorial</h2>
        <p className="text-sm text-[#b4b8c5] mt-1">
          Estruturação assistida para cases no formato guiado (Desafio → Papel &
          Direção → Execução → Entrega).
        </p>
      </header>

      <form
        onSubmit={handleGenerate}
        className="space-y-4 rounded-3xl bg-[#0b0d3a]/60 border border-white/10 p-6"
      >
        <div>
          <label className="block text-xs font-mono uppercase text-[#b4b8c5] mb-2">
            Nome do Projeto / Campanha
          </label>
          <input
            type="text"
            required
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Ex.: Campanha Integrada Swift"
            className="w-full rounded-xl bg-[#040013] border border-white/15 px-4 py-3 text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-[#b4b8c5] mb-2">
            Briefing & Objetivo
          </label>
          <textarea
            rows={4}
            required
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            placeholder="Descreva o contexto, o papel de direção e os entregáveis..."
            className="w-full rounded-xl bg-[#040013] border border-white/15 px-4 py-3 text-white"
          />
        </div>

        <button
          type="submit"
          className="rounded-full bg-[#0048ff] hover:bg-[#8705f2] px-6 py-3 text-sm font-semibold text-white transition-colors"
        >
          Gerar Estrutura Editorial
        </button>
      </form>

      {generated && (
        <pre className="rounded-2xl bg-[#08031f] border border-[#4fe6ff]/40 p-6 text-sm text-[#e2e6f0] whitespace-pre-wrap font-mono">
          {generated}
        </pre>
      )}
    </div>
  );
}
