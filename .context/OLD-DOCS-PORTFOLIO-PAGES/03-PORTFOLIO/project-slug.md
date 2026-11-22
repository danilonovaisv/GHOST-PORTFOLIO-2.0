# Project Slug (/projects/[slug]) — Documentação da Seção

**Rota:** `/app/projects/[slug]/page.tsx`  
**Renderer:** `ProjectRenderer` (`src/components/projects/ProjectRenderer.tsx`)  
**Templates:** ALPA V3 (`ProjectTemplateALPARenderer`), Master V2, Legacy  
**Fallback:** `src/lib/projects/landing-page-fallback.ts`

---

## Objetivo

Página dinâmica de detalhe do projeto (Case Study) com arquitetura ALPA V3 como padrão-ouro para novos projetos.

---

## Arquitetura de Renderização (ALPA V3)

### Dispatcher: `ProjectRenderer.tsx`

Intercepta o tipo do template e delega ao renderer apropriado:

```tsx
switch (parsed.template) {
  case MASTER_PROJECT_TEMPLATE_V3:
  case MASTER_PROJECT_TEMPLATE_V3_HERO:
    return <ProjectTemplateALPARenderer data={parsed.data} />;
  case MASTER_PROJECT_TEMPLATE_V2:
    return <ProjectTemplateMasterRenderer data={parsed.data} />;
  default:
    return <LegacyRenderer data={parsed.data} />;
}
```

### ALPA V3 — 10 Blocos Editoriais (`ProjectTemplateALPARenderer`)

| Bloco        | Componente           | Descrição                        |
| ------------ | -------------------- | -------------------------------- |
| `hero`       | `AlpaHeroLayout`     | Hero full-bleed com mídia + copy |
| `text`       | `AlpaBlockTextFull`  | Texto editorial full-width       |
| `title`      | `AlpaBlockTitle`     | Título decorativo                |
| `grid-2col`  | `AlpaBlockGrid2Col`  | Grade 2 colunas (mídia + texto)  |
| `media-text` | `AlpaBlockMediaText` | Mídia + texto lado a lado        |
| `image-full` | `AlpaBlockImageFull` | Imagem full-width                |
| `video-full` | `AlpaBlockVideoFull` | Vídeo full-width                 |
| `spacer`     | `AlpaBlockSpacer`    | Espaçamento vertical             |
| `quote`      | `AlpaBlockQuote`     | Citação editorial                |
| `cta`        | `AlpaBlockCTA`       | Call-to-action                   |

---

## Resolução de Dados (`/app/projects/[slug]/page.tsx`)

### Prioridade

1. **D1 (Cloudflare):** `getLandingPageBySlugFromD1(db, slug)` — conteúdo completo
2. **Fallback Curado:** `getFallbackLandingPage(slug)` — R2 recovery records
3. **NotFound** — se nenhum dos acima

### Validação de Conteúdo

```tsx
function hasNonEmptyLandingContent(content: unknown): boolean {
  // Verifica gallery_grid, hero_cover_image, hero_top_media, project_title
  // Retorna false para objetos vazios, arrays vazios, strings '[]'/'{}'
}
```

### Merge Inteligente

- Se D1 existe mas conteúdo vazio → usa fallback
- Se D1 existe e tem conteúdo → usa D1 (prioridade)
- Fallback sempre disponível para projetos migrados

---

## SEO & Metadata (`generateMetadata`)

### Open Graph

- `og:image`: `getProjectOgImage(parsed, cover)` → resolvido via `getAssetUrl` (R2 CDN)
- `og:title`: `project.title`
- `og:description`: `getProjectSeoDescription(parsed, title)`
- `og:url`: Canonical `/projects/[slug]`

### JSON-LD (Project)

```tsx
<JsonLd
  pageType="project"
  project={{
    title: project.title,
    description: projectDescription,
    image: ogImage,
    client: parsedMaster?.project_client,
    category: parsedMaster?.project_tags[0],
    year: parsedMaster?.project_year,
    url: projectUrl,
  }}
/>
```

### Robots

- `index: false` se `?from=` param presente (evita duplicate content)

---

## Templates Suportados

| Template                          | Renderer                        | Status                  |
| --------------------------------- | ------------------------------- | ----------------------- |
| `MASTER_PROJECT_TEMPLATE_V3`      | `ProjectTemplateALPARenderer`   | ✅ Padrão-ouro          |
| `MASTER_PROJECT_TEMPLATE_V3_HERO` | `ProjectTemplateALPARenderer`   | ✅ Variant              |
| `MASTER_PROJECT_TEMPLATE_V2`      | `ProjectTemplateMasterRenderer` | ✅ Legado suportado     |
| `MASTER_PROJECT_TEMPLATE`         | `ProjectTemplateMasterRenderer` | ✅ Legado               |
| Legacy (outros)                   | Fallback genérico               | ⚠️ Migração recomendada |

---

## Assets (Cloudflare R2 CDN)

| Asset          | Resolução                                                                     |
| -------------- | ----------------------------------------------------------------------------- |
| Hero/Cover     | `getAssetUrl(getProjectOgImage(parsed, cover), { width: 1200, quality: 80 })` |
| Gallery/Blocos | `getAssetUrl(path)` via `MediaCard` / blocos ALPA                             |
| Fonts          | Self-hosted via R2 (`global/fonts/`)                                          |

---

## Acessibilidade

- Semântica: `<main id="main-content">` + `<section>` por bloco
- Heading hierarchy: H1 (project title) → H2/H3 (blocos)
- `prefers-reduced-motion`: Desabilita animações de bloco
- Focus management: Skip link para `#main-content`
- Imagens: `alt` descritivo via `MediaCard` / blocos ALPA

---

## Performance

- **SSR/CSR Híbrido:** `generateMetadata` async (D1 query) + Client renderer
- **Preload:** `preload` programático de posters/vídeos no `page.tsx`
- **Lazy Load:** Blocos ALPA carregam mídia via `IntersectionObserver`
- **Cache:** `revalidate = 3600` (1 hora) no `page.tsx`

---

## Estado Validado

- ✅ ALPA V3 renderiza 10 blocos editoriais corretamente
- ✅ Fallback R2 funciona para projetos migrados
- ✅ SEO metadata completa (OG, Twitter, JSON-LD)
- ✅ Build check passa
- ✅ Deploy Cloudflare Workers: HTTP/2 200 OK
