# Trabalhos (CRUD Projetos) — Documentação do Módulo

**Rotas:** `/admin/trabalhos`, `/admin/trabalhos/new`, `/admin/trabalhos/[id]`  
**Componentes:** `ProjectForm`, `ProjectsTable`, `ProjectBasicDetailsSection`, `HomeFeaturedSection`, `MediaUploadSection`, `TagsSection`, `MarkdownCaseSection`

---

## Objetivo

CRUD completo de projetos do portfólio com listagem tabular, filtros, toggles server-side e formulário unificado por sections.

---

## Listagem (`/admin/trabalhos`)

### `ProjectsTable` Features

| Feature                 | Implementação                                                        |
| ----------------------- | -------------------------------------------------------------------- |
| **Filtros**             | Tag, Year, Type, Status, Search (debounced)                          |
| **Preview Thumbnail**   | Imagem/Vídeo com indicação 16:9 e 1:1                                |
| **Toggles Server-Side** | `togglePublish`, `toggleFeaturedOnHome`, `toggleFeaturedOnPortfolio` |
| **Ações**               | Editar (`/admin/trabalhos/[id]`), Novo (`/admin/trabalhos/new`)      |

### Server Actions (`src/app/admin/(protected)/trabalhos/actions.ts`)

```tsx
// src/app/admin/(protected)/trabalhos/actions.ts
export async function upsertProjectAction(input: ProjectMutationInput);
export async function deleteProjectAction(id: string);
```

- Validação estrita via Zod (`projectMutationSchema`)
- Persistência primária em Cloudflare D1 (`upsertProjectInD1`, `deleteProjectInD1`) com reconciliação automática de pastas e limpeza de arquivos órfãos no Cloudflare R2 (`moveProjectFolder`, `deleteStorageFiles`, `deleteProjectFolder`)
- Revalidação automática: `/admin/trabalhos`, `/`, `/portfolio`, `/portfolio/[slug]` e `/projects/[slug]`
- Auditoria: `audit_log` (`project.create`, `project.update`, `project.delete`)

---

## Formulário Unificado (`ProjectForm`)

**Arquivo:** `src/components/admin/ProjectForm.tsx`  
**Sections (ordem canônica):**

| Section          | Componente                   | Responsabilidade                                              |
| ---------------- | ---------------------------- | ------------------------------------------------------------- |
| 1. Básico        | `ProjectBasicDetailsSection` | Título, slug, cliente, ano, categoria, tipo, status, links    |
| 2. Home Featured | `HomeFeaturedSection`        | `home_featured.enabled`, `cardStyle`, `logoPath`              |
| 3. Mídia         | `MediaUploadSection`         | Upload R2 (imagens/vídeos), associação cover/square/landscape |
| 4. Tags          | `TagsSection`                | Multi-select tags existentes + criar nova                     |
| 5. Landing Page  | `MarkdownCaseSection`        | Associação opcional com landing page                          |
| 6. SEO/Nav       | `CommonSEOAndNavFields`      | Meta title/description, OG image, nav order                   |

---

## Home Featured Section (`HomeFeaturedSection`)

### Campos Persistidos (`home_featured` jsonb)

```json
{
  "enabled": true,
  "cardStyle": "ANIMATED_BG_INVERTED_LOGO",
  "logoPath": "site-assets/landing-pages/<slug>/assets/logo-inverted.png"
}
```

### Layouts Disponíveis

| `cardStyle`                 | Descrição                                   | Requisitos             |
| --------------------------- | ------------------------------------------- | ---------------------- |
| `ANIMATED_BG_INVERTED_LOGO` | Background animado + logo invertido central | `logoPath` obrigatório |
| `ANIMATED_BG_THUMB`         | Thumb do projeto sem overlay                | Usa capas existentes   |

### Validação

- `enabled` espelha `featured_on_home` (flag principal)
- Layout invertido **exige** `logoPath` (validação Zod)
- Background animado **não persistido** — determinístico por `project.id` (hash)

---

## Mídia & Upload (`MediaUploadSection`)

### Upload R2 (Cloudflare)

- **Bucket:** `portfolio-assets` via `getR2PublicAssetUrl()`
- **Path Pattern:** `site-assets/landing-pages/<slug>/thumbs/...`
- **Formatos:** WebP (imagens), MP4 (vídeos)
- **Thumbnails:** Geradas automaticamente (16:9 + 1:1)

### Associação de Mídia

| Slot        | Uso               | Formato  |
| ----------- | ----------------- | -------- |
| `cover`     | Hero/Thumbnails   | WebP/MP4 |
| `landscape` | Card 16:9         | WebP/MP4 |
| `square`    | Card 1:1 / Mobile | WebP/MP4 |
| `gallery`   | Array de mídias   | WebP/MP4 |

---

## Server Actions (Zod Validado)

```tsx
// src/app/admin/(protected)/trabalhos/actions.ts
export const upsertProjectAction = async (data: ProjectFormData) => {
  // 1. Valida Zod schema
  // 2. Upload mídias → R2
  // 3. Upsert projeto (D1 + Supabase sync)
  // 4. Revalida rotas públicas
  // 5. Auditoria admin_audit_log
};
```

**Revalidação Automática:**

- `/` (Home)
- `/portfolio`
- `/admin/trabalhos`

---

## Criação vs Edição

| Rota                    | Comportamento                                 |
| ----------------------- | --------------------------------------------- |
| `/admin/trabalhos/new`  | Form vazio, `POST` cria novo                  |
| `/admin/trabalhos/[id]` | Preenche com dados existentes, `PUT` atualiza |

**Slug:** Auto-gerado do título (editável), único (constraint D1).

---

## Estado Validado

- ✅ Listagem com filtros (tag, year, type, status, search)
- ✅ Preview thumbnail (imagem/vídeo/HTML video) + indicadores 16:9/1:1
- ✅ Toggles server-side funcionam + revalidação + auditoria
- ✅ Formulário unificado por sections (sem task files legados)
- ✅ Home Featured: 2 layouts, validação logoPath, background determinístico
- ✅ Upload R2 direto com fallback nativo Cloudflare Workers (`env.PORTFOLIO_ASSETS`), eliminando erros de `fs.readFile` em workerd
- ✅ Input direto para URLs/caminhos do R2 na aba `R2 ASSET` com modal visual `AssetPicker` conectado a `/api/site-assets` (D1 + snapshot estático)
- ✅ Suporte completo a snippets e documentos `HTML VIDEO` em capas e thumbnails com autoplay muted e dimensionamento responsivo 100%
- ✅ Build check passa e 100% dos testes unitários/integração aprovados

---

## Registro de Auditoria & Correções de Integração (Storage R2 & HTML Video)

**Data:** 2026-11-15  
**Auditor Responsável:** Senior Auditor & Cloudflare Recovery Agent  
**Contexto dos Problemas Reportados:**

1. **Erro de upload de thumbnails/mídias:** `SYSTEM_ERR: R2_STORAGE_UPLOAD_ERROR. [unenv] fs.readFile is not implemented yet! Request ID: 7c1a72f3-b185-44bb-98ee-80ca4f3899e8.`
2. **Ausência de campo para enviar URL direta de asset do R2:** na aba `R2 ASSET` de capas (`SYSTEM_COVER_16X9` e `SYSTEM_COVER_1X1`), não havia input para colar a URL/path direto e o modal `R2_ASSET_PICKER` exibia "Nenhum asset encontrado" porque consultava o Supabase Client diretamente no browser.
3. **Thumbnails utilizando HTML video não funcionando:** snippets HTML (como `<!DOCTYPE html><html...>` ou `<video autoplay loop>`) colados no campo `HTML VIDEO` tinham a URL corrompida por prefixos de storage em `resolveProjectMedia()`, quebravam o Next Image e não possuíam script de autoplay forçado no iframe `srcDoc`.

**Ações Executadas:**

- `src/lib/storage/r2.ts`: Implementada a resolução e uso prioritário da binding nativa do Cloudflare Workers (`env.PORTFOLIO_ASSETS` via `@opennextjs/cloudflare`), contornando o erro de carregamento de credenciais do AWS SDK v3 em workerd (`fs.readFile`).
- `src/lib/portfolio/project-mappers.ts`: Adicionado guard `if (isHtmlMedia(raw)) return raw;` em `resolveProjectMedia()`, impedindo que códigos HTML recebam prefixo de bucket Cloudflare R2/Supabase, e adicionado mapeamento de `thumbnailHtml` a partir de `url_landscape` ou `url_square`.
- `src/app/api/site-assets/route.ts` & `src/lib/d1/site-assets.ts`: Habilitado suporte a parâmetros de busca (`bucket`, `search`, `page`) nas consultas D1 com fallback resiliente para snapshot estático.
- `src/components/admin/AssetPicker.tsx`: Refatorado para consultar `/api/site-assets` em vez do cliente Supabase; adicionado seletor de buckets (`TODOS`, `portfolio-media`, `site-assets`) e input para envio direto de URL customizada.
- `src/components/admin/form-sections/MediaUploadSection.tsx`: Adicionado campo de texto direto para colar a URL ou caminho do asset no R2 com botão `BUSCAR NO R2`, preview em tempo real (vídeo/imagem) e live preview responsivo do `HTML VIDEO` durante a edição.
- `src/components/admin/ProjectsTable.tsx`: Ajustado `AdminMediaThumb` para detectar `isHtmlMedia(path)` e renderizar um mini preview em iframe sandboxed sem disparar falhas de runtime no `next/image`.
- `src/components/ui/HTMLVideoBlock.tsx`: Aprimorado o CSS injetado e script em `srcDoc` para garantir que elementos `<video>` tenham dimensionamento 100% responsivo (`object-fit: cover`) e reprodução automática garantida (`muted`, `autoplay`, `loop`, `playsInline`).

---

## Registro de Auditoria & Correção de Edição de Trabalhos e Botão `SYSTEM_PUSH_CHANGES`

**Data:** 2026-11-19  
**Auditor Responsável:** Senior Frontend & Admin Reliability Auditor  
**Escopo do Ajuste:** Resolução de erro em que o usuário não conseguia alterar trabalhos postados no ADMIN (ex: atualizar thumbnail/capa) e o botão "SYSTEM_PUSH_CHANGES" falhava silenciosamente sem implementar o ajuste.

### Diagnóstico de Causa Raiz:

1. **Desconexão de Estado Reativo de Mídia (`urlLandscape` / `urlSquare` em `ProjectForm.tsx`):**
   - Ao alterar o modo ou selecionar novo asset no Cloudflare R2 via `AssetPicker`, o `ProjectForm` atualizava seu estado interno (`landscapeR2Url`), mas continuava passando a prop estática `urlLandscape={project?.url_landscape}` para `MediaUploadSection`.
   - O `<input>` do R2 e o preview visual ficavam travados no valor antigo do banco, impedindo digitação ou atualização visual da nova thumb.

2. **Bloqueio Silencioso de Submissão no React Hook Form (`form.handleSubmit` sem `onInvalid`):**
   - O `<form onSubmit={form.handleSubmit(onSubmit)}>` não possuía o handler `onInvalid` do React Hook Form.
   - Qualquer falha de validação no `projectFormSchema` (Zod) cancelava silenciosamente a execução do `onSubmit` sem gerar nenhum alerta, log ou feedback na UI, causando a impressão de que o botão "SYSTEM_PUSH_CHANGES" estava morto/não funcionava.
   - Os campos de formulário não possuíam mensagens de erro (`errors[field]?.message`) conectadas ao `formState`.

3. **Sobrescrita do Campo `thumbnail_path` com Valor Antigo em `upsertProjectAction`:**
   - No `ProjectForm.tsx`, o payload enviava `thumbnail_path: project?.thumbnail_path ?? null`.
   - Quando o usuário trocava a thumb (atualizando `url_landscape`), o `thumbnail_path` persistia a URL anterior. Como os cards da Home e Portfólio priorizam `thumbnail_path` sobre `url_landscape`, o frontend continuava exibindo a thumb antiga.

### Ações Executadas:

- `src/components/admin/ProjectForm.tsx`:
  - Implementado `onInvalid: SubmitErrorHandler<ProjectFormValues>` com captura de erros, exibição em banner de alerta com `role="alert"` e scroll automático com foco no primeiro campo com erro.
  - Criadas variáveis de exibição reativa (`currentLandscapeDisplayUrl` e `currentSquareDisplayUrl`), garantindo que o filho receba o valor ativo conforme o modo selecionado (`r2_url`, `html` ou `file`).
  - Sincronizado `thumbnail_path` e `hero_image_path` com os novos valores de `url_landscape` e `url_square`, garantindo persistência imediata nas vitrines do portfólio.
- `src/components/admin/form-sections/MediaUploadSection.tsx`:
  - Props estendidas com `landscapeFile` e `squareFile`.
  - Adicionado badge de confirmação visual (`SELECTED_FILE: <nome> (<tamanho>)`) ao selecionar novo arquivo local.
  - Sincronização e limpeza bidirecional no modo R2.
- `src/components/admin/form-sections/ProjectBasicDetailsSection.tsx`:
  - Adicionadas mensagens de erro atômicas (`errors.title`, `errors.slug`, `errors.client_name`, `errors.year`) com borda vermelha e acessibilidade via `aria-invalid`.
- Validação: `pnpm run build-check` (typecheck + eslint) e suíte de testes aprovados com 100% de sucesso.
