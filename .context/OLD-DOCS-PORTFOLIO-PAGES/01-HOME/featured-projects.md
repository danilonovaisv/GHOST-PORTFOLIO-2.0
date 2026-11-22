# Featured Projects — Documentação da Seção

**Componentes:** `FeaturedProjectsSection`, `FeaturedProjectsRealtime`, `FeaturedProjectCard`, `FeaturedProjectCardFrame`, `FeaturedProjectAnimatedBackground`, `CTAProjectCard`  
**Configuração:** `src/config/content.ts` (`HOME_CONTENT.featuredProjects`), `src/lib/portfolio/home-featured.ts`  
**Realtime:** Supabase Realtime subscription em `portfolio_projects` (filter `home_featured.enabled = true`)

---

## Objetivo

Showcase curado de 4 trabalhos de alta qualidade em layout editorial estilo revista (Bento Grid), com backgrounds animados determinísticos por projeto.

---

## Layout — Bento Grid Editorial (Fixo)

### Grid Desktop (12 colunas)

| Linha | Composição                              | Colunas    | Altura Mínima (Desktop) |
| ----- | --------------------------------------- | ---------- | ----------------------- |
| 1     | Card 1 (vertical) + Card 2 (horizontal) | 5 + 7 = 12 | 520px / 520px           |
| 2     | Card 3 (hero full-width)                | 12         | 380px                   |
| 3     | Card 4 (médio) + CTA Card               | 8 + 4 = 12 | 360px / 360px           |

```tsx
const FEATURED_GRID_LAYOUT = [
  { gridClass: 'md:col-span-4 lg:col-span-5', frameClass: 'min-h-[520px]' },
  { gridClass: 'md:col-span-4 lg:col-span-7', frameClass: 'min-h-[520px]' },
  { gridClass: 'md:col-span-8 lg:col-span-12', frameClass: 'min-h-[380px]' },
  { gridClass: 'md:col-span-5 lg:col-span-8', frameClass: 'min-h-[360px]' },
] as const;

const CTA_FRAME_CLASS = 'min-h-[360px]';
```

### Mobile (<768px)

- Cards empilhados verticalmente (full-width)
- Alturas adaptadas (`aspect-square` inicial)
- CTA Card como último item
- Espaçamento consistente (gap-4)

---

## Backgrounds Animados (Determinísticos)

### Pool Fixo (3 variantes)

```ts
const FEATURED_PROJECT_BACKGROUND_POOL = [
  'grainient', // @react-bits/Grainient-TS-TW
  'ghost', // @react-bits/GhostCursor-TS-TW
  'aurora', // @react-bits/Aurora-TS-TW
] as const;
```

### Atribuição Determinística

```ts
function getFeaturedProjectBackgroundVariant(
  projectId: string
): BackgroundVariant {
  // Hash estável no project.id → índice no pool fixo
  // Garante que o mesmo projeto SEMPRE recebe o mesmo background
  // Elimina hydration mismatch entre SSR, cliente e realtime
}
```

**Regra:** O background animado **não é persistido** no projeto. Apenas o layout do card (`home_featured.cardStyle`) é salvo.

---

## Layouts Persistidos (Admin)

### Coluna: `portfolio_projects.home_featured` (jsonb)

```json
{
  "enabled": true,
  "cardStyle": "ANIMATED_BG_INVERTED_LOGO",
  "logoPath": "site-assets/landing-pages/<slug>/assets/logo-inverted.png"
}
```

### Layouts Disponíveis

| Layout                      | Descrição                                           | Requisitos                   |
| --------------------------- | --------------------------------------------------- | ---------------------------- |
| `ANIMATED_BG_INVERTED_LOGO` | Background animado + logo invertido central fixo    | `logoPath` obrigatório       |
| `ANIMATED_BG_THUMB`         | Thumb do projeto sem overlay (usa capas existentes) | `url_landscape`/`url_square` |

### Fallback / Retrocompatibilidade

- `featured_on_home` continua sendo flag principal de destaque
- `home_featured.enabled` espelha esse estado
- Se `home_featured` não existe → assume `ANIMATED_BG_THUMB`
- Se `ANIMATED_BG_INVERTED_LOGO` mas sem `logoPath` → degrada para thumb overlay
- Se sem thumb válida → fallback textual com categoria

---

## Interações (Desktop)

### Hover (Ghost Protocol — sem scale)

```tsx
image: { translateY: -1px }  // NÃO scale
arrow: { translateX: 20px }
shadow: { shadow-xl shadow-blue-500/10 }
glow: { #8705f2 no shell + btn-icon-circle }
ctaSmall: { blue → purple (#8705f2) }
duration: 500-700ms
```

### Scroll Reveal

```tsx
container: { opacity: 0 → 1, y: 40 → 0 }
cards: { scale: 0.96 → 1, staggerChildren: 0.12 }
duration: 0.7s
```

### Mouse Parallax (sutil)

- Cursor tracking leve no background animado
- `pointer-events: none` na camada animada

---

## Performance & Otimização

| Otimização           | Implementação                                                                     |
| -------------------- | --------------------------------------------------------------------------------- |
| **Reduced Motion**   | `prefers-reduced-motion` + suporte WebGL + `hover/pointer: fine` gate             |
| **Offscreen Pause**  | `IntersectionObserver` — desmonta animação fora da viewport                       |
| **Hidden Tab Pause** | `document.visibilitychange`                                                       |
| **DPR Budget**       | `GhostCursor`: maxDPR 0.65, targetPixels 180k; `Grainient`/`Aurora`: DPR limitado |
| **SSR/CSR**          | Wrappers `dynamic(..., { ssr: false })`; SSR renderiza só superfície estática     |

---

## Assets & Configuração

### Backgrounds (ReactBits via shadcn)

| Variante     | Pacote                          | Path R2 (fallback estático)                         |
| ------------ | ------------------------------- | --------------------------------------------------- |
| Grainient    | `@react-bits/Grainient-TS-TW`   | `site-assets/home/featured/grainient-fallback.webp` |
| Ghost Cursor | `@react-bits/GhostCursor-TS-TW` | `site-assets/home/featured/ghost-fallback.webp`     |
| Aurora       | `@react-bits/Aurora-TS-TW`      | `site-assets/home/featured/aurora-fallback.webp`    |

### CTA Card

| Propriedade | Valor                                          |
| ----------- | ---------------------------------------------- |
| Headline    | `Like what you see?`                           |
| Button      | `view projects →`                              |
| Background  | `#040013`                                      |
| Hover       | Text `#0057FF`, arrow `translateX(4px)`, 300ms |
| Destino     | `/portfolio`                                   |

---

## Admin — Área "Destaques HOME"

- Toggle: `Exibir este trabalho como destaque na Home`
- Select: Layout (`ANIMATED_BG_INVERTED_LOGO` | `ANIMATED_BG_THUMB`)
- Upload: Logo invertido (validação obrigatória para layout invertido)
- Validação: Impede salvar layout invertido sem logo

---

## Estado Validado (2026-05-05)

- ✅ `items-stretch`, `self-stretch`, `min-h-0` no bento grid + skeleton
- ✅ Wrapper clicável `block` + shell `h-full min-h-0 flex flex-col`
- ✅ `CTAProjectCard` adere a `h-full min-h-0 flex-1` (alinhamento com Card 4)
- ✅ Playwright: delta de altura **0px** entre cards pareados (tablet, desktop, wide)
- ✅ Atribuição determinística por `project.id` — zero hydration mismatch
- ✅ Shuffle diário (`stableShuffle` window='daily') altera ordem, não variante

---

## Débito Técnico

- Adicionar 4º background: requer registro no pool, fallback estático, render no resolver, validação GPU mobile
- Monitorar custo de GPU em dispositivos low-end (especialmente `GhostCursor`)
