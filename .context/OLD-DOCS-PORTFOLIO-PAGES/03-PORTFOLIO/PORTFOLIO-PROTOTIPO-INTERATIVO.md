# 🎬 PORTFOLIO — Protótipo Interativo (v4.0)

**Status:** ✅ Canônico — Sincronizado com produção Cloudflare Workers  
**Última Atualização:** 2026-11-14  
**Stack:** Next.js 16.4.6 • React 19.3.1 • Cloudflare Workers • D1 • R2 CDN

---

## Visão Geral

A página **/portfolio** é o showcase completo de projetos com grid editorial, LERP scroll, filtros sincronizados via URL e modal/tipo A/B para detalhes.

### Princípios Fundamentais

- **Mobile-first** com expansão progressiva
- **LERP Scroll:** Suavização de scroll para grid (desktop, >6 projetos)
- **Filtros sincronizados URL:** `?category=` + `?page=` (SSR + CSR)
- **Modal canônico:** Timeline de animação 0→1500ms (abertura) / reversa (fechamento)
- **Assets via R2 CDN:** `https://assets.portfoliodanilo.com`

---

## Arquitetura da Página

### Ordem das Seções (Canônica)

| Ordem | Seção            | Componente                             | Arquivo de Documentação |
| ----- | ---------------- | -------------------------------------- | ----------------------- |
| 1     | Header           | `SiteHeader` (reuso)                   | `header.md`             |
| 2     | Hero             | `PortfolioHeroNew`                     | `hero.md`               |
| 3     | Gallery          | `ProjectsGallery`                      | `gallery.md`            |
| 4     | Project Card     | `ProjectCard`                          | `project-card.md`       |
| 5     | Modal / Tipo A/B | `PortfolioModal`                       | `portfolio-modal.md`    |
| 6     | Project Slug     | `/projects/[slug]` + `ProjectRenderer` | `project-slug.md`       |
| 7     | Site Closure     | `SiteClosure` (reuso)                  | `site-closure.md`       |

---

## Stack & Dependências Críticas

| Camada    | Tecnologia                                                                       |
| --------- | -------------------------------------------------------------------------------- |
| Framework | Next.js 16.4.6 (App Router, Turbopack)                                           |
| Runtime   | Cloudflare Workers (`@opennextjs/cloudflare` 1.20.17)                            |
| Database  | Cloudflare D1 (`portfolio-db`) + Supabase (Realtime fallback)                    |
| Storage   | Cloudflare R2 (`portfolio-assets`) via CDN `https://assets.portfoliodanilo.com`  |
| Auth      | Supabase SSR (cookies `__session`)                                               |
| Motion    | Framer Motion 14.14.0 • Lenis 1.3.27 • GSAP 3.15.1                               |
| 3D        | Não aplicável (página 2D)                                                        |
| Fonts     | `Manrope` Variable (wght 200–800) • `PPSupplyMono` Variable — self-hosted via R2 |

---

## Referências Visuais

| Dispositivo | Arquivo                 |
| ----------- | ----------------------- |
| Desktop     | `PORTFOLIO-LAYOUYT.jpg` |
| Mobile      | `PORTFOLIO-MOBILE.jpg`  |

---

## Decisões Arquiteturais (ADRs)

| ADR     | Descrição                                                          |
| ------- | ------------------------------------------------------------------ |
| ADR-020 | `PortfolioHeroNew` com LERP scroll + grid editorial variável       |
| ADR-021 | `ProjectsGallery` com LERP + filtros URL + paginação server/client |
| ADR-022 | `ProjectCard` com hover media lazy-load + MediaCard unificado      |
| ADR-023 | Modal timeline canônica 0→1500ms (abertura) / reversa (fechamento) |
| ADR-024 | ALPA V3 para `/projects/[slug]` (10 blocos editoriais)             |
| ADR-025 | Site Closure compartilhado                                         |

---

## Validação de Qualidade

- ✅ `pnpm run build-check` — 0 erros TypeScript, 0 warnings ESLint
- ✅ `pnpm run build` — rotas compiladas com sucesso
- ✅ Deploy Cloudflare Workers — HTTP/2 200 OK
- ✅ LERP Scroll — 60 FPS, sem layout shift
- ✅ Modal — Timeline canônica respeitada, focus management
- ✅ Filtros URL — SSR + CSR sincronizados, paginação server/client
- ✅ Assets servidos via Cloudflare R2 CDN
