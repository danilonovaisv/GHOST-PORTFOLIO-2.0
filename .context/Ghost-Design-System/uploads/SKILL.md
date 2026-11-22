---
name: design-system
description: Ativada para criação de UI, componentes, layouts, tokens de cores e padrões de animação baseados no Ghost Design System v4.0 (alinhado com DS 2.0).
---

# Ghost Design System v4.0

## Visão Geral

O Ghost Design System foca em "presença sem ruído". A interface deve ser invisível até ser ativada pela intenção do usuário.

Alinhado com **Ghost Design System 2.0** (canonical specification em `.context/DESIGN-SYSTEM.md`).

## Design Tokens

### Cores (Canonical names — DS 2.0 §2)

- **Void Black (Background):** `--color-background` / `--color-void-black` — `#040013` (Fundo infinito).
- **Abyss Start:** `--color-abyss-start` — `#0c1445` (Gradiente atmosférico topo).
- **Abyss Mid:** `--color-abyss-mid` — `#08031f` (Gradiente atmosférico meio).
- **Abyss End:** `--color-abyss-end` — `#040013` (= background).
- **Deep Neutral:** `--color-neutral` / `--color-deep-neutral` — `#0b0d3a` (Cards, containers).
- **Ghost Glass Surface:** `--color-glass-surface` — `rgba(255,255,255,0.05)` (Cartões translúcidos).
- **Ghost Glass Border:** `--color-glass-border` — `rgba(255,255,255,0.1)` (Bordas translúcidas).

**Brand Colors:**
- **Brand Blue:** `--color-bluePrimary` / `--color-brand-blue` — `#0048ff` (CTAs primários, estados ativos).
- **Blue Hover:** `--color-blue-hover` — `#2e85f2` (Hover estado).
- **Blue Active:** `--color-blue-active` — `#0037c2` (Pressed estado).
- **Ghost Cyan:** `--color-blueAccent` / `--color-ghost-cyan` — `#4fe6ff` (Focus rings, highlights espectrais).

**Restricted Accents (uso restrito):**
- **Purple Anomaly:** `--color-purpleDetails` / `--color-purple-anomaly` — `#8705f2` (APENAS hover circle do AntigravityCTA + glitch accents).
- **Pink Accent:** `--color-pinkDetails` / `--color-pink-accent` — `#f501d3` (Micro-acentos, shader highlights, Lab tags).

**Text Hierarchy (DS 2.0 §2):**
- **Text Primary:** `--color-text` / `--color-text-primary` — `#fcffff` (AAA 19.6:1).
- **Text Editorial:** `--color-text-editorial` — `#e2e6f0` (Long-form, baixa halation, AAA 15.8:1) **NEW**.
- **Text Secondary:** `--color-text-secondary` — `#b4b8c5` (Captions, metadata, AAA 9.8:1) **UPDATED from #a1a3a3**.
- **Text Muted:** `--color-text-muted` — `#a1a3a3` (Legado, deactivated states, AAA 7.8:1).
- **Text Emphasis:** `--color-textEmphasis` — `#2e85f2`.
- **Text Highlight:** `--color-textHighlight` — `#4fe6ff`.

**System:**
- **System Red:** `--color-redAccent` / `--color-system-red` — `#e50914` (Erros, destrutivo).

### Tipografia (DS 2.0 §3)

**Font Stack:**
- **Primary (`--font-sans`):** `Manrope` Variable (wght 200–800, self-hosted WOFF2).
- **Mono (`--font-mono`):** `PPSupplyMono` (Technical metadata, coordinates, tags).

**Fluid Scale (clamp):**

| Token | Mobile (375px) | Desktop (1680px) | Weight | Line Height | Tracking |
|---|---|---|---|---|---|
| `--font-hero-manifesto` | 2.5rem (40px) | 5.25rem (84px) | 800 | 1.04 | -0.03em |
| `--font-display` | 2.25rem (36px) | 4.5rem (72px) | 800 | 1.08 | -0.025em |
| `--font-h1` | 1.875rem (30px) | 3.5rem (56px) | 700 | 1.1 | -0.02em |
| `--font-h2` | 1.5rem (24px) | 2.5rem (40px) | 600 | 1.15 | -0.015em |
| `--font-h3` | 1.25rem (20px) | 1.75rem (28px) | 500 | 1.22 | -0.01em |
| `--font-body-editorial` | 1.125rem (18px) | 1.25rem (20px) | 400 | 1.65 | 0em **NEW** |
| `--font-body` | 1.0625rem (17px) | 1.125rem (18px) | 400 | 1.55 | 0em |
| `--font-small` | 0.875rem (14px) | 0.875rem (14px) | 400 | 1.45 | 0.01em |
| `--font-micro-mono` | 0.75rem (12px) | 0.75rem (12px) | 400 (Mono) | 1.4 | 0.08em (uppercase) |

**Optical Sizing:** `font-optical-sizing: auto` global em `html`.

### Motion (DS 2.0 §5)

**Easing Curves:**
- `GHOST_EASE` (padrão): `[0.22, 1, 0.36, 1]` — UI & editorial reveals.
- `GHOST_EASE_SOFT`: `[0.25, 1, 0.5, 1]` — Atmosférico.
- `GHOST_EASE_HEAVY`: `[0.43, 0.13, 0.23, 0.96]` — Spatial moves.
- `GHOST_EASE_AMBIENT`: `[0.17, 0.55, 0.55, 1]` — Long atmospheric layers.

**Durations:**
- `--duration-micro`: 160ms (focus rings, icons)
- `--duration-fast`: 220ms (button hovers, pills)
- `--duration-standard`: 300ms (UI transitions)
- `--duration-modal`: 500ms (drawers, curtains)
- `--duration-reveal`: 800ms (editorial reveals)
- `--duration-atmosphere`: 1500ms (hero ambient)

**Constraints:**
- Allowed: `opacity`, `translateY(≤ 18px)`, `blur(≤ 8px)`
- Forbidden: `scale`, `bounce`, `rotate` on content
- Reduced motion: cross-fade only, disable parallax/translateY/blur

## Layout & Grid (DS 2.0 §4)

- **Desktop (≥1024px):** 12 col, 32px gutter, `clamp(24px, 5vw, 96px)` outer margin, max 1680px
- **Tablet (768–1023px):** 8 col, 24px gutter, 48px outer margin
- **Mobile (<768px):** 4 col, 16px gutter, 24px outer margin

**Section Rhythm:**
- Mobile: `py-16` (64px) → Tablet: `py-24` (96px) → Desktop: `py-32` (128px)

**Container Padding:**
- Mobile: `px-6` (24px) → Tablet: `px-12` (48px) → Desktop: `clamp(24px, 5vw, 96px)`

## CTA Sizes (Fixed Min-Widths)

| Breakpoint | Token | Value |
|---|---|---|
| Mobile | `--cta-min-mobile` | 181px |
| Tablet | `--cta-min-tablet` | 201px |
| Desktop | `--cta-min-desktop` | 241px |
| Circle | `--cta-circle` | 48px |

## Z-Index (19-Layer Canonical)

| Token | Value |
|---|---|
| `--z-layer-base` | 0 |
| `--z-layer-glass` | 10 |
| `--z-layer-content` | 20 |
| `--z-layer-3d` | 30 |
| `--z-layer-cta` | 40 |
| `--z-layer-overlay` | 50 |
| `--z-layer-header` | 55 |
| `--z-layer-lightbox` | 70 |
| `--z-layer-modal` | 100 |
| `--z-layer-cursor` | 110 |
| `--z-layer-preloader` | 1000 |
| `--z-layer-skip-link` | 1300 |
| `--z-layer-debug-top` | 9999 |

**Rule:** Nunca use `z-[nnn]` raw; sempre referencie o token.

## Component Patterns (v4.0)

### Primary CTA — `<AntigravityCTA />`
- Mandatório para todas ações primárias de página.
- Default: `vamos trabalhar juntos →`, href `/#contact`, cor `#0048ff`.
- Hover: Circle muda para Purple Anomaly (`#8705f2`) + separação 8px.

### Small CTA — `.btn-icon-circle`
- 48px Circle (`w-12 h-12`).
- Default: Blue (`--color-bluePrimary`).
- Hover: Purple Anomaly (`--color-purpleDetails`).

### Cards
- Background: `bg-white/5` (Glass) ou `--color-neutral` (Deep Neutral).
- Border: `1px solid var(--color-glass-border)`.
- Backdrop: `backdrop-blur-md`.
- Sem drop-shadow em cards escuros.

## Implementation Rules (Strict)

1. **Mobile First** — lógica mobile primeiro, `md:`/`lg:` overrides.
2. **No Magic Numbers** — use CSS variables / Tailwind tokens.
3. **Token Only** — nunca hardcode hex em componentes. Use `var(--token-name)`.
4. **Z-Index** — nunca `z-[nnn]` raw; sempre token.
5. **Reduced Motion** — `prefers-reduced-motion` desativa Ghost easing (cross-fade only).
6. **Focus Visible** — Ghost Cyan ring obrigatório.
7. **Performance** — `dpr={[1,2]}` em R3F, `will-change` parcimonioso.

---

*Certified by Ghost Commander — System Integrity Verified.*