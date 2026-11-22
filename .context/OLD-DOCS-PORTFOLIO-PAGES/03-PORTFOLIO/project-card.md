# Project Card — Documentação da Seção

**Componente:** `ProjectCard` (`src/components/portfolio/ProjectCard.tsx`)  
**Media:** `MediaCard` (`src/components/ui/media/MediaCard.tsx`) — unificado para imagem/vídeo/HTML  
**Helpers:** `src/lib/portfolio/card-media.ts` (`getPreferredCoverForSlot`, `resolveProjectMedia`, `resolveProjectHoverMedia`)

---

## Objetivo

Card editorial com hover states refinados: imagem estática por padrão, vídeo/HTML animado aparece no hover se disponível (lazy-loaded).

---

## Anatomia Visual

```tsx
<m.button
  layout="position"
  className={cn(
    baseCardClasses,
    sizeClasses[size],
    mobileCardClasses
  )}
  onClick={handleClick}
  onMouseEnter={...}
  onMouseLeave={...}
>
  {/* Media Layer (z-0) */}
  <div className="absolute inset-0 h-full z-0">
    {/* Static Image — always visible */}
    <MediaCard media={desktopMedia} ... />
    <MediaCard media={mobileMedia} ... />

    {/* Video — lazy-loaded on first hover */}
    {hasVideo && hoverMedia && hasHoverRef.current && (
      <MediaCard media={hoverMedia} autoPlay={isHovered} preload="none" />
    )}
  </div>

  {/* Overlay Layer (z-10) */}
  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6">
    {/* Category badge */}
    <p className="text-[10px] uppercase tracking-[0.22em] text-blueAccent/90">
      {project.displayCategory}
    </p>

    {/* Title */}
    <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold leading-[1.1]">
      {project.title}
    </h3>

    {/* Meta: Client • Year */}
    <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-white/70">
      {project.client && <span className="text-white/90">{project.client}</span>}
      {project.client && project.year && <span className="text-blueAccent/40">•</span>}
      {project.year && <span>{project.year}</span>}
    </div>

    {/* Tags (sr-only para SEO) */}
    {project.tags && project.tags.length > 0 && (
      <div className="sr-only">Tags: {project.tags.join(', ')}</div>
    )}
  </div>
</m.button>
```

---

## Media Resolution (Smart)

### Cover Selection por Slot + Size

```tsx
const desktopPreferredCover = getPreferredCoverForSlot(
  'portfolio-card-desktop',
  size
);
const desktopMedia = resolveProjectMedia(project, desktopPreferredCover, {
  fit: 'cover',
});
const mobileMedia =
  resolveProjectMedia(project, 'square', { fit: 'cover' }) ?? desktopMedia;
```

### Hover Media (Video/HTML)

```tsx
const hoverMedia = resolveProjectHoverMedia(
  project,
  desktopMedia?.format ?? desktopPreferredCover,
  { fit: 'cover' }
);

const hasVideo =
  !!hoverMedia &&
  !(
    hoverMedia.src === desktopMedia?.src &&
    hoverMedia.src === mobileMedia?.src &&
    desktopMedia?.kind === hoverMedia.kind &&
    mobileMedia?.kind === hoverMedia.kind
  );
```

**Regra:** Sempre mostra imagem estática por padrão. Vídeo/HTML aparece no hover (lazy-loaded, `preload="none"`).

---

## Size Classes (Responsivo)

| Size   | Desktop (≥1024px)               | Mobile (<640px)             |
| ------ | ------------------------------- | --------------------------- |
| `sm`   | `col-span-4` / `aspect-[4/5]`   | Full-width, `aspect-square` |
| `md`   | `col-span-4` / `aspect-[4/5]`   | Full-width, `aspect-square` |
| `lg`   | `col-span-8` / `aspect-[8/5]`   | Full-width, `aspect-square` |
| `wide` | `col-span-12` / `aspect-[16/9]` | Full-width, `aspect-square` |
| `tall` | `col-span-4` / `aspect-[3/5]`   | Full-width, `aspect-square` |

**Mobile:** `max-sm:!w-full max-sm:!h-auto max-sm:!border-none max-sm:!bg-transparent max-sm:!aspect-square max-sm:!block max-sm:!p-0 max-sm:!m-0`

---

## Estados Interativos

### Hover / Focus (Desktop)

```tsx
whileTap={reduceMotion ? undefined : { opacity: 0.9 }}
onMouseEnter={() => { hasHoverRef.current = true; setIsHovered(true); }}
onMouseLeave={() => setIsHovered(false)}
onFocus={() => { hasHoverRef.current = true; setIsHovered(true); }}
onBlur={() => setIsHovered(false)}
onTouchStart={() => { hasHoverRef.current = true; }}
```

### Overlay Opacity

- **Default:** `opacity-0`
- **Hover/Focus (Desktop):** `sm:group-hover:opacity-100`
- **Mobile:** `max-sm:opacity-100` (sempre visível)
- **Background adaptativo:**
  - Com vídeo/HTML: `sm:bg-gradient-to-t sm:from-background/95 sm:via-background/50 sm:to-background/20 sm:backdrop-blur-[2px]`
  - Sem vídeo: `sm:bg-background/90 sm:backdrop-blur-md`

### Transform (Ghost Protocol — sem scale)

```tsx
transition-[transform,box-shadow,filter] duration-fast ease-out
sm:hover:-translate-y-1
sm:hover:shadow-[0_18px_40px_rgba(0,0,0,0.4)]
sm:hover:brightness-105
```

---

## Scroll Reveal (Entrada)

```tsx
initial={reduceMotion ? false : { opacity: 0, y: MOTION_TOKENS.offset.standard }}
whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
viewport={{ once: true, amount: 0.22, margin: '0px 0px -12% 0px' }}
transition={{ duration: MOTION_TOKENS.duration.normal, ease: GHOST_EASE }}
```

---

## Destino do Click (Roteamento)

```tsx
const destination =
  project.destination ??
  (project.landingPageSlug
    ? { type: 'internal_landing', landingSlug: project.landingPageSlug }
    : project.link && project.category === 'Landing Page'
      ? { type: 'external_url', href: project.link, url: project.link }
      : { type: 'modal' });
```

| Tipo                    | Comportamento                                                    |
| ----------------------- | ---------------------------------------------------------------- |
| `internal_landing`      | `router.push(/projects/[slug]?from=portfolio&originCard=[slug])` |
| `external_url` / `page` | `window.open(url, target)` ou `router.push(/path)`               |
| `modal`                 | Abre `PortfolioModal` (via `PortfolioClient`)                    |

---

## Acessibilidade

- `m.button` nativo (semântico)
- `aria-haspopup="dialog"` para destinos modal
- `aria-labelledby` aponta para `h3` do título
- `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60`
- `layout="position"` (Framer Motion) para animações suaves
- `sr-only` tags para SEO
- `prefers-reduced-motion`: desabilita hover media + animações de entrada

---

## Assets & Sizing

### Poster Fallback

```tsx
const cardPoster =
  project.imageLandscape || project.imageSquare || DEFAULT_VIDEO_POSTER;
```

### Sizes (Next.js Image)

```tsx
const sizeAwareSizes: Record<ProjectCardSize, string> = {
  sm: '(max-width: 640px) 92vw, (max-width: 1024px) 48vw, 400px',
  md: '(max-width: 640px) 92vw, (max-width: 1024px) 48vw, 400px',
  lg: '(max-width: 640px) 92vw, (max-width: 1024px) 92vw, 800px',
  wide: '(max-width: 640px) 92vw, (max-width: 1024px) 92vw, 1200px',
  tall: '(max-width: 640px) 92vw, (max-width: 1024px) 48vw, 400px',
};
```

### Object Position

```tsx
const objectPosition = project.layout?.objectPosition ?? 'center';
```

---

## MediaCard (Unificado)

Componente único para imagem, vídeo e HTML:

- **Imagem:** `next/image` com `sizes`, `priority`, `placeholder="blur"`
- **Vídeo:** `<video>` com `autoPlay`, `loop`, `muted`, `playsInline`, `preload`
- **HTML:** `<iframe>` para embeds (YouTube, etc.)

---

## Estado Validado

- ✅ Hover media lazy-load funciona (preload="none", carrega no primeiro hover)
- ✅ Mobile: overlay sempre visível, sem hover
- ✅ Ghost Protocol: sem scale, apenas translateY + shadow + brightness
- ✅ Scroll reveal com stagger via Gallery
- ✅ Roteamento: internal_landing → `/projects/[slug]`, external → window.open, modal → PortfolioModal
- ✅ Build check passa
