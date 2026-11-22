# 🏠 HOME — Protótipo Interativo (v4.1)

**Status:** ✅ Canônico — Sincronizado com produção Cloudflare Workers  
**Última Atualização:** 2026-11-14  
**Stack:** Next.js 16.4.6 • React 19.3.1 • Cloudflare Workers • D1 • R2 CDN

---

## Visão Geral

A **Homepage** (`/`) é a porta de entrada editorial do portfólio. Estabelece a atmosfera Ghost através de WebGL atmosférico, tipografia impactante e narrativa visual que guia do brand intro → work showcase → contact.

### Princípios Fundamentais

- **Mobile-first** com expansão progressiva para desktop
- **Zero Jank Policy:** 60 FPS mandatório no WebGL (R3F)
- **Editorial Aesthetics:** Grid 12-col, tipografia fluida Manrope, motion como linguagem
- **Performance:** LCP < 2.5s, assets via Cloudflare R2 CDN (`https://assets.portfoliodanilo.com`)

---

## Arquitetura da Página

### Ordem das Seções (Canônica)

| Ordem | Seção              | Componente                                             | Arquivo de Documentação           |
| ----- | ------------------ | ------------------------------------------------------ | --------------------------------- |
| 1     | Header             | `SiteHeader`                                           | `header.md`                       |
| 2     | Hero               | `HomeHero` + `GhostSceneWrapper`                       | `hero.md`                         |
| 3     | Video Manifesto    | `VideoManifesto`                                       | `hero.md` (seção Video Manifesto) |
| 4     | Portfolio Showcase | `PortfolioShowcase`                                    | `portfolio-showcase.md`           |
| 5     | Featured Projects  | `FeaturedProjectsSection` + `FeaturedProjectsRealtime` | `featured-projects.md`            |
| 6     | Shader Section     | `ShaderSection`                                        | `shader-section.md`               |
| 7     | Site Closure       | `SiteClosure` (Clients + Contact + Footer)             | `site-closure.md`                 |

---

## Stack & Dependências Críticas

| Camada    | Tecnologia                                                                                     |
| --------- | ---------------------------------------------------------------------------------------------- |
| Framework | Next.js 16.4.6 (App Router, Turbopack)                                                         |
| Runtime   | Cloudflare Workers (`@opennextjs/cloudflare` 1.20.17)                                          |
| Database  | Cloudflare D1 (`portfolio-db`)                                                                 |
| Storage   | Cloudflare R2 (`portfolio-assets`) via CDN `https://assets.portfoliodanilo.com`                |
| Auth      | Supabase SSR (cookies `__session`)                                                             |
| 3D/WebGL  | React Three Fiber 9.8.2 • Three.js 0.187 • `@react-three/drei` • `@react-three/postprocessing` |
| Motion    | Framer Motion 14.14.0 • Lenis 1.3.27 • GSAP 3.15.1                                             |
| Styling   | Tailwind CSS 4.3.5 • CSS Variables (Ghost Design System)                                       |
| Fonts     | `Manrope` Variable (wght 200–800) • `PPSupplyMono` Variable — self-hosted via R2               |

---

## Referências Visuais

| Dispositivo | Arquivo            |
| ----------- | ------------------ |
| Desktop     | `HOME-DESKTOP.jpg` |
| Mobile      | `HOME-MOBILE.jpg`  |

---

## Decisões Arquiteturais (ADRs)

| ADR     | Descrição                                                                 |
| ------- | ------------------------------------------------------------------------- |
| ADR-001 | Header responsivo com estratégia desktop/mobile desacoplada               |
| ADR-002 | Hero híbrido 2D+3D com camadas z-index estratificadas                     |
| ADR-003 | Featured Projects com Bento Grid editorial (5/7/12/8+4 cols)              |
| ADR-004 | Backgrounds animados determinísticos por `project.id` (hash estável)      |
| ADR-005 | Site Closure unifica Clients/Contact/Footer como componente compartilhado |

---

## Validação de Qualidade

- ✅ `pnpm run build-check` — 0 erros TypeScript, 0 warnings ESLint
- ✅ `pnpm run build` — 23 rotas compiladas com sucesso
- ✅ Deploy Cloudflare Workers — HTTP/2 200 OK (edge São Paulo)
- ✅ WebGL Performance — 60 FPS estável (Vanilla Three.js + InstancedMesh)
- ✅ Acessibilidade — WCAG AA+, `prefers-reduced-motion` respeitado
