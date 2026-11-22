# Portfolio Danilo — UI Kit

High-fidelity click-thru prototype of `portfoliodanilo.com`.

**Version:** 4.0 (aligned with Ghost Design System 2.0)

## Screens
- **Home** — Hero manifesto, portfolio showcase categories, featured projects bento grid, client brands, contact section
- **Portfolio** — Category filter, asymmetric bento grid
- **Sobre** — Origin story, what I do, method, beliefs, closing
- **Contato** — Contact form with fields

## Files
| File | Purpose |
|---|---|
| `Shared.jsx` | Tokens, AntigravityCTA, badges, icons (v4.0: canonical token names) |
| `Header.jsx` | Fluid glass pill nav + mobile bar (v4.0: CSS variable refs) |
| `Hero.jsx` | Hero manifesto section (v4.0: CSS variable refs) |
| `ProjectsGrid.jsx` | Featured projects bento grid (v4.0: gradient uses tokens) |
| `PortfolioShowcase.jsx` | Category showcase stripes (v4.0: gradient uses tokens) |
| `AboutPage.jsx` | Full Sobre page sections (v4.0: CSS variable refs) |
| `Footer.jsx` | Blue footer (v4.0: CSS variable refs) |

## Token System (v4.0)
All components now reference the canonical token names from `colors_and_type.css`:
- `--color-background` / `--color-bluePrimary` / `--color-blueAccent` / `--color-purpleDetails` / `--color-pinkDetails`
- Semantic aliases: `--color-brand-blue`, `--color-ghost-cyan`, `--color-purple-anomaly`, `--color-pink-accent`
- Text hierarchy: `--color-text`, `--color-text-editorial`, `--color-text-secondary`, `--color-text-muted`
- Surfaces: `--color-glass-surface`, `--color-glass-border`, `--color-neutral`
- Motion: `--ease-ghost`, `--duration-fast`, `--duration-reveal`, `--duration-modal`

## Design Width
1440px desktop prototype. Mobile at 390px.