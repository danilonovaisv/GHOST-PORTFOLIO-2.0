# Landing Pages — Documentação do Módulo

**Rotas:** `/admin/landing-pages`, `/admin/landing-pages/new`, `/admin/landing-pages/[id]`  
**Componentes:** `LandingPageForm`, `LandingPageEditorSwitch`, `LandingPageHeader`, `LandingPageSettings`, `BlockEditorV3`  
**Templates:** ALPA V3 (canônico) — `BlockEditorV3` + `presets.ts`  
**Server Actions:** `listLandingPagesAction`, `getLandingPageAction`, `saveLandingPageAction`, `deleteLandingPageAction`

---

## Objetivo

CRUD de Landing Pages (Case Studies) com editor visual baseado em **ALPA V3** (padrão-ouro). Legado/V1/V2 removidos.

---

## ALPA V3 — Padrão Canônico

### Estrutura de Blocos (`gallery_grid`)

```json
{
  "id": "block-uuid",
  "type": "hero|text|title|grid-2col|media-text|image-full|video-full|spacer|quote|cta",
  "content": {
    "text": "...",
    "text2": "...",
    "textConfig": {},
    "textConfig2": {},
    "media": "path/to/asset",
    "media2": "path/to/asset",
    "alt": "...",
    "alt2": "...",
    "poster": "path/to/poster",
    "poster2": "...",
    "mediaType": "image|video|html",
    "mediaType2": "...",
    "bandColor": "#040013"
  },
  "order": 0
}
```

### 10 Tipos de Blocos (Presets em `presets.ts`)

| Tipo         | Componente           | Descrição                       |
| ------------ | -------------------- | ------------------------------- |
| `hero`       | `AlpaHeroLayout`     | Hero full-bleed mídia + copy    |
| `text`       | `AlpaBlockTextFull`  | Texto editorial full-width      |
| `title`      | `AlpaBlockTitle`     | Título decorativo               |
| `grid-2col`  | `AlpaBlockGrid2Col`  | Grade 2 colunas (mídia + texto) |
| `media-text` | `AlpaBlockMediaText` | Mídia + texto lado a lado       |
| `image-full` | `AlpaBlockImageFull` | Imagem full-width               |
| `video-full` | `AlpaBlockVideoFull` | Vídeo full-width                |
| `spacer`     | `AlpaBlockSpacer`    | Espaçamento vertical controlado |
| `quote`      | `AlpaBlockQuote`     | Citação editorial               |
| `cta`        | `AlpaBlockCTA`       | Call-to-action                  |

---

## Editor (`LandingPageForm` + `BlockEditorV3`)

### Fluxo de Edição

1. **Header:** Título, slug, template badge (ALPA V3), ações (salvar, excluir, preview)
2. **Settings:** `LandingPageSettings` (meta SEO, OG image, nav order)
3. **Blocos:** `BlockEditorV3` — lista ordenada, drag-drop reorder
   - Cada bloco: type selector + campos contextuais
   - Upload mídia via `MediaAssetField` (R2 direto)
   - `order` persistido automaticamente (reindex ao mover)

### Persistência Canônica (`saveLandingPageAction`)

```tsx
// 1. Editor monta estado local com uploads transitórios (file, previewUrl)
// 2. prepareLandingPageData() → saveMasterTemplateV3()
// 3. Uploads → R2: site-assets/landing-pages/<slug>/...
// 4. sanitizeMasterV3BlockContent() remove campos transitórios (file*, previewUrl*, media1, alt1, poster1)
// 5. stripMasterV3Draft() serializa apenas shape canônico
// 6. Revalida: /admin/landing-pages, /portfolio
```

### Campos Proibidos no JSON Persistido

```json
// NUNCA persistir:
"file", "file1", "file2", "previewUrl", "previewUrl1", "previewUrl2",
"media1", "alt1", "poster1"
```

---

## Listagem (`/admin/landing-pages`)

### Features

| Feature            | Detalhe                                                          |
| ------------------ | ---------------------------------------------------------------- |
| **Badge Template** | Detecta: Legacy / Master V1 / V2 / **V3 (canônico)**             |
| **Ações**          | Novo, Editar, Excluir, Abrir página pública (`/projects/[slug]`) |
| **Filtros**        | Busca por título/slug, filtro por template                       |

### Server Actions (Zod)

```tsx
export async function listLandingPagesAction() {
  /* ... */
}
export async function getLandingPageAction(id: string) {
  /* ... */
}
export async function saveLandingPageAction(data: LandingPageFormData) {
  /* ... */
}
export async function deleteLandingPageAction(id: string) {
  /* ... */
}
```

- Validação Zod completa
- Revalidação: `/admin/landing-pages`, `/portfolio`
- Auditoria: `admin_audit_log` (`landing_page.create/update/delete`)

---

## Fixes Históricos (2026-03-08/09)

### Problemas Resolvidos

| Issue                                | Causa Raiz                                     | Fix                                                     |
| ------------------------------------ | ---------------------------------------------- | ------------------------------------------------------- |
| Preset `text` removido               | `BASIC_PRESETS` incompleto                     | Restaurado em `presets.ts`                              |
| Campos transitórios persistidos      | `BlockEditorV3` salvava `file*`, `previewUrl*` | `sanitizeMasterV3BlockContent()` remove antes de salvar |
| Aliases quebrados (`media1`, `alt1`) | Leitura ignorava aliases                       | Parser tolera legacy em `normalizeMasterTemplateV3()`   |
| Save quebrado (App Router)           | Import dinâmico `await import(...)`            | Import estático `upsertProjectAction`                   |

### Backfill Remoto (2026-03-09)

- Páginas corrigidas no Supabase: `dntro`, `glad-manifesto`
- Ação: Remoção `file*`, `previewUrl*` + conversão `media1`→`media`

---

## Revalidação & Auditoria

**Revalidação:** `/admin/landing-pages`, `/portfolio`  
**Auditoria:** `admin_audit_log` (`landing_page.create/update/delete`)

---

## Estado Validado

- ✅ ALPA V3 canônico (10 blocos, presets completos)
- ✅ `BlockEditorV3` drag-drop + reindex `order`
- ✅ Persistência canônica (sem campos transitórios)
- ✅ Parser tolera legacy (`media1`→`media`)
- ✅ Save estático (import estático Server Actions)
- ✅ Revalidação + Auditoria
- ✅ Build check passa
