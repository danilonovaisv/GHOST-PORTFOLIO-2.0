# 🧠 SOBRE — Protótipo Interativo (v2.0)

**Status:** ✅ Canônico — Sincronizado com produção Cloudflare Workers  
**Última Atualização:** 2026-11-14  
**Stack:** Next.js 16.4.6 • React 19.3.1 • Cloudflare Workers • D1 • R2 CDN

---

## Visão Geral

A página **/sobre** estabelece conexão silenciosa, profundidade e confiança através de design que age no subconsciente. Narrativa sequencial: identidade → origem → capacidade → método → propósito → prova → fechamento.

### Princípios Fundamentais

- **Mobile-first** com expansão progressiva para desktop
- **Narrativa sequencial:** cada seção constrói sobre a anterior
- **Espaço negativo:** elemento ativo do Ghost Design
- **Contraste legível:** texto sempre acessível sobre mídias
- **Assets via R2 CDN:** `https://assets.portfoliodanilo.com`

---

## Design System

> **Fonte Canônica:** [`GHOST-DESIGN-SYSTEM.md`](../GHOST-DESIGN-SYSTEM.md) — Single Source of Truth para tokens, motion, grid, componentes.

Esta página referencia o Design System canônico. Valores abaixo são para contexto local; em caso de divergência, o `GHOST-DESIGN-SYSTEM.md` prevalece.

---

## Arquitetura da Página

### Ordem das Seções (Canônica)

| Ordem | Seção                  | Componente                                         | Arquivo de Documentação     |
| ----- | ---------------------- | -------------------------------------------------- | --------------------------- |
| 1     | Header                 | `SiteHeader` (reuso)                               | `header.md`                 |
| 2     | Hero / Manifesto       | `AboutHero`                                        | `hero-manifesto.md`         |
| 3     | Origem Criativa        | `AboutOrigin`                                      | `origem-criativa.md`        |
| 4     | O Que Eu Faço          | `AboutWhatIDo`                                     | `o-que-eu-faco.md`          |
| 5     | Como Eu Trabalho       | `AboutMethod`                                      | `como-eu-trabalho.md`       |
| 6     | O Que Me Move          | `ManifestoScrollSection` + `WhatMovesMeBackground` | `o-que-me-move.md`          |
| 7     | Prova & Autoridade     | `AboutProof`                                       | `prova-autoridade.md`       |
| 8     | Fechamento/Confirmação | `AboutClosing`                                     | `fechamento-confirmacao.md` |
| 9     | Sticky Contact CTA     | `StickyContactCTA`                                 | `sticky-contact-cta.md`     |
| 10    | Site Closure           | `SiteClosure` (reuso)                              | `site-closure.md`           |

---

## Stack & Dependências Críticas

| Camada    | Tecnologia                                                                       |
| --------- | -------------------------------------------------------------------------------- |
| Framework | Next.js 16.4.6 (App Router, Turbopack)                                           |
| Runtime   | Cloudflare Workers (`@opennextjs/cloudflare` 1.20.17)                            |
| Database  | Cloudflare D1 (`portfolio-db`)                                                   |
| Storage   | Cloudflare R2 (`portfolio-assets`) via CDN `https://assets.portfoliodanilo.com`  |
| Auth      | Supabase SSR (cookies `__session`)                                               |
| 3D/WebGL  | React Three Fiber 9.8.2 • Three.js 0.187 (WhatMovesMeBackground)                 |
| Motion    | Framer Motion 14.14.0 • Lenis 1.3.27 • GSAP 3.15.1 + ScrollTrigger               |
| Fonts     | `Manrope` Variable (wght 200–800) • `PPSupplyMono` Variable — self-hosted via R2 |

---

## Referências Visuais

| Dispositivo       | Arquivo                      |
| ----------------- | ---------------------------- |
| Desktop (Inicial) | `SOBRE-DESCKTOP-INICIAL.jpg` |
| Desktop (Final)   | `SOBRE-DESKTOP-FINAL.jpg`    |
| Mobile (Inicial)  | `SOBRE-MOBILE-INICIAL.jpg`   |
| Mobile (Final)    | `SOBRE-MOBILE-FINAL.jpg`     |

---

## Decisões Arquiteturais (ADRs)

| ADR     | Descrição                                               |
| ------- | ------------------------------------------------------- |
| ADR-010 | Hero com vídeo R2 + scroll parallax (Framer Motion)     |
| ADR-011 | Origem Criativa: GSAP ScrollTrigger pin + mask reveal   |
| ADR-012 | O Que Eu Faço: scroll horizontal GSAP (7 cards)         |
| ADR-013 | Como Eu Trabalho: vídeo bg + overlay gradiente          |
| ADR-014 | O Que Me Move: R3F shader background + stagger CSS      |
| ADR-015 | Site Closure compartilhado (Clients + Contact + Footer) |

---

## Validação de Qualidade

- ✅ `pnpm run build-check` — 0 erros TypeScript, 0 warnings ESLint
- ✅ `pnpm run build` — rotas compiladas com sucesso
- ✅ Deploy Cloudflare Workers — HTTP/2 200 OK
- ✅ GSAP ScrollTrigger — 60 FPS, sem layout shift
- ✅ Acessibilidade — WCAG AA+, `prefers-reduced-motion` respeitado
- ✅ Assets servidos via Cloudflare R2 CDN
