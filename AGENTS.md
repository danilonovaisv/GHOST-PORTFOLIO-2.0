# AGENTS.md — GHOST PORTFOLIO 2.0 (Universal Multi-IDE Entry Point)

> **System:** GHOST-PORTFOLIO-2.0 — Executive Digital Portfolio Ecosystem for Danilo Novais  
> **Supported Environments:** Google Antigravity, Claude Code, Cursor, OpenAI Codex  
> **Governance Protocol:** PREVC (`PLANNING → REVIEW → EXECUTION → VALIDATION → CONFIRMATION`)

---

## 1. Single Source of Truth (Architecture & Intelligence)

This repository uses a unified, IDE-agnostic intelligence architecture. Do not duplicate rules across IDE-specific files; always load from `.context/` and `.agents/`:

1. **Constitutional Charter & Current State:**
   - [`.context/PROJECT-CONSTITUTION.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/PROJECT-CONSTITUTION.md)
   - [`.context/active-state.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/active-state.md)
   - [`.context/DECISION-LOG.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/DECISION-LOG.md)
2. **Strategy, UX & Design System 2.0:**
   - [`.context/PRODUCT-STRATEGY.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/PRODUCT-STRATEGY.md)
   - [`.context/CREATIVE-DIRECTION.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/CREATIVE-DIRECTION.md)
   - [`.context/CONTENT-STRATEGY.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/CONTENT-STRATEGY.md)
   - [`.context/INFORMATION-ARCHITECTURE.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/INFORMATION-ARCHITECTURE.md)
   - [`.context/DESIGN-SYSTEM.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/DESIGN-SYSTEM.md)
3. **Technical, Data, Security & Media Architecture:**
   - [`.context/TECHNICAL-ARCHITECTURE.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/TECHNICAL-ARCHITECTURE.md)
   - [`.context/COMPONENT-ARCHITECTURE.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/COMPONENT-ARCHITECTURE.md)
   - [`.context/DATABASE-SCHEMA.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/DATABASE-SCHEMA.md)
   - [`.context/SECURITY-ARCHITECTURE.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/SECURITY-ARCHITECTURE.md)
   - [`.context/MEDIA-ARCHITECTURE.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/MEDIA-ARCHITECTURE.md)
   - [`.context/QUALITY-GATES.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/QUALITY-GATES.md)
4. **Multi-Agent Battalion & Skills:**
   - [`.agents/AGENTS_MANIFEST.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.agents/AGENTS_MANIFEST.md) (19 Specialized Agents in `.agents/agents/`)
   - `.agents/skills/` (Progressive-Disclosure Skills; inventarie os diretórios atuais)
   - `.agents/rules/` (6 Canonical Rule Sets)
   - `.agents/workflows/` (PREVC Workflows; descubra os arquivos atuais)

---

## 2. Non-Negotiable Operational Rules

1. **Never touch production (`https://portfoliodanilo.com`) or `PORTFOLIO-DANILO-FINAL`.**
2. **Never fabricate client names, metrics, or project results.**
3. **Always query Context7 before implementing Next.js 16, React 19, Tailwind CSS v4, or Supabase SSR patterns.**
4. **Never report a Quality Gate (`QG-01`–`QG-15`) as `PASS` without command execution evidence.**
5. **Respect Human Approval Gates (`REVIEW_REQUIRED` and `HUMAN_CONFIRMATION`).**

---

## 3. Context Navigation Protocol (Graphify + Mother Brain)

Para compreensão arquitetural, fluxos de dados, decisões e implementação, obedeça rigorosamente à hierarquia:

1. **Camada 1 — Graphify (Estrutura e Relacionamentos):**
   - Consulte o grafo local (`graphify-out/`) antes de leitura massiva de código: `graphify query "<pergunta>"`.
   - Inspecione conexões e dependências com `graphify path "<A>" "<B>"` e impacto com `graphify affected "<Simbolo>"`.
   - Consulte `graphify-out/GRAPH_REPORT.md` e `graphify-out/graph.html` para visão macro da topologia.
   - *Guardrail Inviolável:* Nunca use o Graphify como substituto do código-fonte real.

2. **Camada 2 — Mother Brain (Decisões, Contexto e Memória Canônica):**
   - Consulte o vault canônico em `/Users/danilonovais/OBSIDIAN` (`02-projects/ghost-portfolio-2/project.md`, `00-system/registries/projects.yaml`, ADRs e histórico persistente) para decisões arquiteturais e contexto cross-project.
   - *Guardrail Inviolável:* Nunca use o Mother Brain como substituto do estado atual e do código na árvore de trabalho do projeto.

3. **Camada 3 — Arquivos-Fonte (Edição e Implementação):**
   - Inspecione arquivos de código (`src/`, `tests/`, etc.) pontualmente, quando for necessário editar código ou quando as camadas anteriores forem insuficientes.

## 4. Orquestração de mudanças

Para ajustes, novas seções, features, refactors, conteúdo ou autoria, carregue
[project-2-0-orchestration](.agents/skills/project-2-0-orchestration/SKILL.md).
Siga descoberta em leitura, entendimento confirmado, plano aprovado, delegação aos
perfis existentes, execução incremental, verificação, documentação e handoff.
Reaproveite aprovação explícita ainda válida; apresente novo delta se o escopo mudar.

A fonte editável fica em `.agents/skills/`. Claude Code e o caminho adicional
`.codex/skills/` usam links para a mesma fonte. Consulte o blueprint de tooling em
[docs/implementation/PROJECT-2-0-ORCHESTRATION.md](docs/implementation/PROJECT-2-0-ORCHESTRATION.md).
Descubra comandos em `package.json`; comando previsto em blueprint não é comando
instalado. Resultado histórico em `.context/active-state.md` não comprova teste atual.
Nunca leia arquivos de credenciais para fazer descoberta de agentes/skills.



<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
