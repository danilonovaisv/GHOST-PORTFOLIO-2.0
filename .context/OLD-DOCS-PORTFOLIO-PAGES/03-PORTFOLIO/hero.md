# Hero (PORTFOLIO) — Documentação da Seção

**Componente:** `PortfolioHeroNew` (`src/components/portfolio/PortfolioHeroNew.tsx`)  
**Configuração:** `src/config/content.ts` (`PORTFOLIO_CONTENT.hero`), `src/lib/video-assets.ts` (`RESPONSIVE_VIDEOS.portfolioHero`)

---

## Objetivo

Hero full-bleed com vídeo looping + grid editorial variável (não hero simples full-screen). Estabelece atmosfera do portfolio com LERP scroll integrado.

---

## Diferença vs Docs Legadas

| Aspecto  | Docs Legadas                                                   | Implementação Real (`PortfolioHeroNew`)                      |
| -------- | -------------------------------------------------------------- | ------------------------------------------------------------ |
| Layout   | Vídeo simples full-screen + overlay + título/CTA centralizados | **LERP scroll** + grid editorial variável (12 col)           |
| Conteúdo | Título "portfólio showcase" + CTA "vamos trabalhar juntos"     | **Grid editorial** com tamanhos variáveis (8/4/4/8/4/8/4/12) |
| Scroll   | Estático                                                       | **LERP suavizado** (desktop, >6 itens)                       |

---

## Layout & Comportamento

### Desktop (≥1024px)

- **Full-bleed real:** `w-full` (sem hacks `w-screen left-1/2 -translate-x-1/2`)
- Vídeo background: `object-cover`, `object-position` calibrado
- Grid editorial variável integrado (ver `gallery.md`)
- LERP scroll ativo para suavização

### Mobile (<768px)

- Vídeo mobile dedicado
- Altura adaptada (`min-h-screen` ou `h-[50vh]`)
- Grid colapsa para 1 coluna
- LERP desabilitado (performance)

---

## Vídeo (Cloudflare R2 CDN)

| Asset         | Path R2                                                       |
| ------------- | ------------------------------------------------------------- |
| Video Desktop | `site-assets/portfolio/hero/portfolio.hero_desktop_video.mp4` |
| Video Mobile  | `site-assets/portfolio/hero/portfolio.hero_mobile_video.mp4`  |

**Configuração:** `src/lib/video-assets.ts` → `RESPONSIVE_VIDEOS.portfolioHero`

```tsx
<video
  autoPlay
  loop
  muted
  playsInline
  className="absolute inset-0 w-full h-full object-cover"
/>
```

---

## Overlay

```css
background: linear-gradient(
  to bottom,
  rgba(0, 0, 0, 0.6) 0%,
  rgba(0, 0, 0, 0.4) 50%,
  rgba(0, 0, 0, 0.6) 100%
);
```

Garante legibilidade do texto sobre qualquer frame do vídeo.

---

## Integração com Gallery

O `PortfolioHeroNew` **não é um componente isolado** — ele faz parte do fluxo de LERP scroll que inclui a Gallery. O track do LERP abrange Hero + Gallery como unidade contínua.

Ver [`gallery.md`](gallery.md) para detalhes do LERP scroll e grid editorial.

---

## Acessibilidade

- Vídeo: `aria-hidden="true"` (decorativo)
- Contraste garantido pelo overlay
- `prefers-reduced-motion`: desabilita LERP, vídeo pausa

---

## Performance

- Preload: `preload="metadata"` (não `auto`)
- Lazy load: IntersectionObserver para vídeo
- LERP desabilitado em mobile (<768px) e `prefers-reduced-motion`
