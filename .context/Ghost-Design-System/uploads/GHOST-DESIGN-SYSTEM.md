# 🫥 Ghost Design System — Tokens + Global Rules

**Version:** 4.0 (Aligned with DS 2.0) • **Date:** 2026-11-14

> This file is the **Single Source of Truth** for the Ghost System.
> It consolidates design tokens, motion principles, and architectural rules driven by the "Ghost" philosophy:
> _Presence without noise. Motion as breath. Design as an invisible guide._

---

## 1. Design Tokens (The Code)

### 1.1 Color Palette

**Philosophy:** Deep, void-like backgrounds (`Void Black`) pierced by electric, spectral light (`Brand Blue`, `Ghost Cyan`).

| Token                | Variable                        | Value     | Usage                                                                     |
| :------------------- | :------------------------------ | :-------- | :------------------------------------------------------------------------ |
| **Void Black**       | `--color-background` / `--color-void-black` | `#040013` | The infinite background. Absolute distinct from "Black". Never use `#000000`. |
| **Abyss Start**      | `--color-abyss-start`           | `#0c1445` | Atmospheric gradient top (hero + project hero abyss drift).               |
| **Abyss Mid**        | `--color-abyss-mid`             | `#08031f` | Atmospheric gradient midpoint.                                            |
| **Abyss End**        | `--color-abyss-end`             | `#040013` | Atmospheric gradient end stop = `--color-background`.                     |
| **Deep Neutral**     | `--color-neutral` / `--color-deep-neutral` | `#0b0d3a` | Card surfaces, bento containers, subtle structural blocks.                |
| **Ghost Glass**      | `--color-glass-surface`         | `rgba(255, 255, 255, 0.05)` | Translucent glass cards (`backdrop-blur-md` + `border-white/10`). |
| **Ghost Glass Border** | `--color-glass-border`          | `rgba(255, 255, 255, 0.1)`  | Translucent border.                                                       |

| Token                | Variable                        | Value     | Usage                                                                     |
| :------------------- | :------------------------------ | :-------- | :------------------------------------------------------------------------ |
| **Brand Blue**       | `--color-bluePrimary` / `--color-brand-blue` | `#0048ff` | Primary CTAs, active indicators, brand anchor. AA Large (4.62:1). |
| **Blue Hover**       | `--color-blue-hover`            | `#2e85f2` | Hover state for blue interactive surfaces and inline links. AA (6.54:1). |
| **Blue Active**      | `--color-blue-active`           | `#0037c2` | Pressed state.                                                            |
| **Ghost Cyan**       | `--color-blueAccent` / `--color-ghost-cyan` | `#4fe6ff` | Focus rings, spectral highlights, active coordinates, outline CTAs. AAA (13.4:1). |

| Token                | Variable                        | Value     | Usage                                                                     |
| :------------------- | :------------------------------ | :-------- | :------------------------------------------------------------------------ |
| **Text Primary**     | `--color-text` / `--color-text-primary` | `#fcffff` | Headlines, primary body copy, active navigation labels. AAA (19.6:1).    |
| **Text Editorial**   | `--color-text-editorial`        | `#e2e6f0` | Long-form case study narrative paragraphs (reduces halation on dark bg). AAA (15.8:1). **NEW in GS 2.0** |
| **Text Secondary**   | `--color-text-secondary`        | `#b4b8c5` | Captions, role descriptions, secondary metadata. AAA (9.8:1). Updated from `#a1a3a3`. |
| **Text Muted**       | `--color-text-muted`            | `#a1a3a3` | Deactivated states, subtle index numbers. AAA (7.8:1). Legacy kept for compat. |

| Token                | Variable                        | Value     | Usage                                                                     |
| :------------------- | :------------------------------ | :-------- | :------------------------------------------------------------------------ |
| **Purple Anomaly**   | `--color-purpleDetails` / `--color-purple-anomaly` | `#8705f2` | **Strictly restricted** to `<AntigravityCTA />` hover circle and glitch accents. |
| **Pink Accent**      | `--color-pinkDetails` / `--color-pink-accent`     | `#f501d3` | Micro-accents, shader highlights, experimental Lab tags.                  |
| **System Error**     | `--color-redAccent` / `--color-system-red`        | `#e50914` | Validation errors, destructive warnings, system alerts. AA (4.8:1).       |

**Semantic Aliases (for backward compat):**
- `--color-primary` = `--color-bluePrimary`
- `--color-accent` = `--color-blueAccent`
- `--color-surface` = `--color-neutral`
- `--color-border` = `--color-glass-border`
- `--color-border-focus` = `--color-blueAccent`

---

### 1.2 Typography

**Fonts:**
- **Primary:** `Manrope` Variable Font (UI, Display, Editorial — wght 200–800, self-hosted WOFF2, `font-display: swap`).
- **Mono:** `PPSupplyMono` (Technical metadata, coordinates, tags — self-hosted WOFF2).

**Fluid Scale (Clamp) — DS 2.0 §3.2:**

| Class / Token              | Mobile (`375px`) | Desktop (`1680px`) | Formula | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `.text-hero-manifesto`     | `2.5rem` (40px)  | `5.25rem` (84px)   | `clamp(2.5rem, 5.5vw, 5.25rem)` | 800 | 1.04 | `-0.03em` |
| `.text-display`            | `2.25rem` (36px) | `4.5rem` (72px)    | `clamp(2.25rem, 5vw, 4.5rem)`   | 800 | 1.08 | `-0.025em` |
| `.text-h1`                 | `1.875rem` (30px)| `3.5rem` (56px)    | `clamp(1.875rem, 4vw, 3.5rem)`  | 700 | 1.1  | `-0.02em` |
| `.text-h2`                 | `1.5rem` (24px)  | `2.5rem` (40px)    | `clamp(1.5rem, 3vw, 2.5rem)`    | 600 | 1.15 | `-0.015em` |
| `.text-h3`                 | `1.25rem` (20px) | `1.75rem` (28px)   | `clamp(1.25rem, 2vw, 1.75rem)`  | 500 | 1.22 | `-0.01em` |
| `.text-body-editorial`     | `1.125rem` (18px)| `1.25rem` (20px)   | `clamp(1.125rem, 1.4vw, 1.25rem)` | 400 | **1.65** | `0em` **NEW in GS 2.0** |
| `.text-body`               | `1.125rem` (18px)| `1.125rem` (18px)  | `clamp(1.0625rem, 1.2vw, 1.125rem)` | 400 | 1.55 | `0em` |
| `.text-small`              | `0.875rem` (14px)| `0.875rem` (14px)  | `0.875rem` | 400 | 1.45 | `0.01em` |
| `.text-micro-mono`         | `0.75rem` (12px) | `0.75rem` (12px)   | `0.75rem` | 400 (Mono) | 1.4 | `0.08em` (uppercase) |

**Font Families:**
- `--font-sans`: `'Manrope', ui-sans-serif, system-ui, sans-serif`
- `--font-mono`: `'PPSupplyMono', 'Space Mono', monospace`

**Optical Sizing:** Enabled globally via `font-optical-sizing: auto` on `html`.

---

### 1.3 Spacing & Grid (The Rhythm)

**Grid System:**
- **Desktop (`≥ 1024px`):** 12 columns, `32px` gutter, `clamp(24px, 5vw, 96px)` outer margin, max container width `1680px`.
- **Tablet (`768px – 1023px`):** 8 columns, `24px` gutter, `48px` (`px-12`) outer margin.
- **Mobile (`< 768px` — Mobile First):** 4 columns, `16px` gutter, `24px` (`px-6`) outer margin.

**Standard Section Padding (Vertical Rhythm):**
- **Mobile:** `py-16` (`64px`)
- **Tablet:** `md:py-24` (`96px`)
- **Desktop:** `lg:py-32` (`128px`)

**Case Study Editorial Block Gap:**
- **Mobile:** `gap-16` (`64px`)
- **Tablet:** `md:gap-24` (`96px`)
- **Desktop:** `lg:gap-32` (`128px`)

**Container Padding (Outer Margin):**
- **Mobile:** `px-6` (`24px`)
- **Tablet:** `px-12` (`48px`)
- **Desktop:** `clamp(24px, 5vw, 96px)`

**Spacing Tokens (4px base):**
- `--space-1` ... `--space-32` (4px → 128px)

---

### 1.4 Border Radius (Concentric Rule)

**Rule:** `child_radius = parent_radius − padding` (geometric perfection).

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--radius-sm` | `0.25rem` (4px) | Tags |
| `--radius-md` | `0.625rem` (10px) | Cards |
| `--radius-lg` | `1rem` (16px) | Modals |
| `--radius-xl` | `1.25rem` (20px) | Scenes |
| `--radius-2xl` | `1.75rem` (28px) | Scene sm |
| `--radius-3xl` | `2.25rem` (36px) | Scene lg |
| `--radius-full` | `9999px` | Pills, circles, CTA circles |

---

### 1.5 CTA Sizes (Fixed Min-Widths)

| Breakpoint | Token | Value |
| :--- | :--- | :--- |
| Mobile | `--cta-min-mobile` | `181px` |
| Tablet | `--cta-min-tablet` | `201px` |
| Desktop | `--cta-min-desktop` | `241px` |
| Circle | `--cta-circle` | `48px` |

---

### 1.6 Z-Index Governance (Canonical 19-Layer Scale)

Preserves exact v3.2 stacking tokens. Raw `z-[number]` utilities prohibited.

| Token CSS var | Value | Usage |
| :--- | :---: | :--- |
| `--z-base` / `--z-layer-base` | 0 | Background base (gradients, video base) |
| `--z-glass` / `--z-layer-glass` | 10 | Glass/overlay utility (soft masks) |
| `--z-content` / `--z-layer-content` | 20 | Primary content (text, images) |
| `--z-3d` / `--z-layer-3d` | 30 | Canvas / R3F FX |
| `--z-cta` / `--z-layer-cta` | 40 | Floating CTAs |
| `--z-overlay` / `--z-layer-overlay` | 50 | Inline overlays |
| `--z-header` / `--z-layer-header` | 55 | Site header |
| `--z-mobile-text` / `--z-layer-mobile-text` | 60 | Critical mobile text layer |
| `--z-debug-low` / `--z-layer-debug-low` | 65 | Dev-only inline debug |
| `--z-lightbox` / `--z-layer-lightbox` | 70 | Image lightbox |
| `--z-mobile-header` / `--z-layer-mobile-header` | 80 | Fixed mobile bar |
| `--z-mobile-pre` / `--z-layer-mobile-pre` | 85 | Pre-menu curtain layers |
| `--z-mobile-menu` / `--z-layer-mobile-menu` | 90 | Fullscreen mobile menu |
| `--z-mobile-menu-control` / `--z-layer-mobile-menu-control` | 92 | Mobile trigger while dialog is open |
| `--z-modal-scrim` / `--z-layer-modal-scrim` | 95 | Modal backdrop |
| `--z-modal` / `--z-layer-modal` | 100 | Modal surface |
| `--z-modal-close` / `--z-layer-modal-close` | 105 | Modal close button |
| `--z-cursor` / `--z-layer-cursor` | 110 | Custom cursor (topmost UI) |
| `--z-preloader` / `--z-layer-preloader` | 1000 | Preloader screen |
| `--z-skip-link` / `--z-layer-skip-link` | 1300 | Accessibility skip link |
| `--z-debug-top` / `--z-layer-debug-top` | 9999 | Dev debugger only |

**Rule:** Never use raw `z-[nnn]`; always reference a token. Anything above 110 is development-only.

---

## 2. Motion Vocabulary & Tokens (DS 2.0 §5)

### 2.1 Easing Curves

| Constant | Curve | When to use |
| :--- | :--- | :--- |
| `GHOST_EASE` | `[0.22, 1, 0.36, 1]` | Default UI & editorial reveals (fast start, heavy brake). |
| `GHOST_EASE_SOFT` | `[0.25, 1, 0.5, 1]` | Atmospheric transitions, long-running belief/intro scenes. |
| `GHOST_EASE_HEAVY` | `[0.43, 0.13, 0.23, 0.96]` | Large spatial moves (hero camera, big translateX/Y). |
| `GHOST_EASE_AMBIENT` | `[0.17, 0.55, 0.55, 1]` | Long atmospheric layers only — belief backgrounds, gradient drifts, manifesto scroll fades. Never on UI controls. |

### 2.2 Duration Tokens

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--duration-micro` | `160ms` | Focus rings, icon shifts |
| `--duration-fast` | `220ms` | Button hovers, filter pills |
| `--duration-standard` | `300ms` | Standard UI transitions |
| `--duration-modal` | `500ms` | Drawer/curtain transitions |
| `--duration-reveal` | `800ms` | Editorial section/card scroll reveals |
| `--duration-atmosphere` | `1500ms` | Hero ambient fade-in |

### 2.3 Motion Constraints (Strict)

- **Allowed Content Properties:** `opacity`, `transform: translateY(≤ 18px)`, `filter: blur(≤ 8px)`.
- **Forbidden Content Properties:** `scale`, `bounce`, `rotate` on content/UI.
- **Reduced Motion Mandate:** Disable parallax, `translateY`, blur reveals, continuous WebGL loops. Reduce all transitions to instant or `200ms` opacity crossfades.

### 2.4 Interaction Rules

- **Hovers:** Silence. No massive scaling. Subtle opacity change or glow intensity shift.
- **Scroll:** Use `lenis` for smooth inertia. Parallax subtle (< 15% shift).
- **Focus rings:** Must be visible, use Ghost Cyan (`--color-blueAccent`).

---

## 3. Component Architecture

### 3.1 Base Components

**Buttons:**
- `default`: Solid Brand Blue (`--color-bluePrimary`), rounded-full or rounded-md.
- `ghost`: Transparent with minimal hover glow.
- `outline`: 1px Border Ghost Cyan (`--color-blueAccent`).

**Cards:**
- Background: `bg-white/5` (Glass) or `--color-neutral` (Deep Neutral).
- Border: `1px solid var(--color-glass-border)`.
- Backdrop: `backdrop-blur-md`.
- No drop-shadow on dark cards — they sit in void.

### 3.2 Feature Components
- `<GhostText />`: Text that blurs in (opacity 0→1 + blur 10px→0).
- `<GhostGlitch />`: For "anomalies" or hover states (restricted to Purple Anomaly).
- `.std-grid`: Wrapper enforcing 4/8/12 column layout.

### 3.3 CTA Components

**Small CTA (`.btn-icon-circle`):**
- **Structure:** 48px Circle (`w-12 h-12`).
- **Default:** Brand Blue (`--color-bluePrimary`).
- **Hover:** Purple Anomaly (`--color-purpleDetails`).
- **Icon:** `ArrowUpRight` (White).
- **Usage:** Project Cards, Secondary actions.

**Primary CTA (`<AntigravityCTA />`):**
- **Mandate:** All primary page actions use `<AntigravityCTA />`.
- **Default:** label `vamos trabalhar juntos →` + href `/#contact` + color `#0048ff`.
- **Sizing (Fixed Min-Widths):** Mobile `181px`, Tablet `201px`, Desktop `241px`.
- **Behavior (Ghost Interaction):**
  - Idle: Pill Blue + Circle Blue.
  - Hover: Pill Blue (Static) + Circle Purple Anomaly + separation 8px + icon rotation.

---

## 4. Global Implementation Rules

1. **Mobile First:** Write logic for mobile first. Use `md:` and `lg:` overrides.
2. **No Magic Numbers:** Use Tailwind tokens / CSS variables. If you need `123px`, ask why.
3. **Performance:**
   - No animations running off-screen.
   - Use `will-change` sparingly.
   - R3F Canvas must define `dpr={[1, 2]}`.
4. **Accessibility:**
   - Contrast AA+ mandatory (WCAG 2.2).
   - `prefers-reduced-motion` must disable "Ghost" easing (use cross-fade).
   - Interactive elements focus states must be visible (Ghost Cyan ring).
5. **Token Usage:** Never hardcode hex in components. Use CSS variables or semantic aliases.
6. **Z-Index:** Never use raw `z-[nnn]`; always reference token.

---

## 5. File Organization (DS 2.0 Compliance)

```
.context/Ghost-Design-System/
├── colors_and_type.css      # Single source of truth (CSS variables + utility classes)
├── README.md                # Human-readable documentation
├── CLAUDE.md                # Agent configuration
├── SKILL.md                 # Agent skill manifest
├── fonts/                   # Manrope Variable WOFF2 (self-hosted)
├── assets/                  # Logos, favicons
├── preview/                 # Interactive token/component previews
├── ui_kits/
│   └── portfolio/           # High-fidelity React prototype
└── uploads/                 # Sync copies for other agents (GHOST-DESIGN-SYSTEM.md, SKILL.md)
```

**Single Source of Truth:** `colors_and_type.css` (via `@theme` in `globals.css` for Next.js).

---

*Certified by Ghost Commander — System Integrity Verified.*