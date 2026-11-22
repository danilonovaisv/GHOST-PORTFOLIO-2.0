# Mídia & Layout — Documentação do Módulo

**Rota:** `/admin/midia`  
**Componentes:** `AssetGallery`, `AssetForm`, `AssetGuide`, `AssetRoleMenu`  
**Server Actions:** `upsertAsset`, `assignAssetRole`, `removeAsset`

---

## Objetivo

Gestão centralizada de assets do site (`site_assets`) com normalização de registros, galeria com busca/filtros/paginação e associação de roles (uso do asset).

---

## Listagem (`AssetGallery`)

### Features

| Feature       | Implementação                               |
| ------------- | ------------------------------------------- |
| **Busca**     | Por key, file_path, description (debounced) |
| **Filtros**   | Bucket (`site-assets`                       | `portfolio-media`), Asset Type, Role |
| **Paginação** | 20 itens/página, server-side (D1)           |
| **Preview**   | Thumbnail clicável → modal full-size        |
| **Contagem**  | Total assets + por bucket/tipo              |

### Normalização de Registros

- Filtra chaves inválidas/órfãs
- Agrupa por `key` (último registro vence)
- Contagem de ativos únicos vs registros brutos

---

## Formulário (`AssetForm`)

### Criação / Edição

| Campo         | Tipo    | Obrigatório | Detalhes                                                              |
| ------------- | ------- | ----------- | --------------------------------------------------------------------- |
| `key`         | string  | Sim         | Única, path-like (ex: `global/logos/LogoDark.svg`)                    |
| `bucket`      | enum    | Sim         | `site-assets` \| `portfolio-media`                                    |
| `file_path`   | string  | Sim         | Path no R2 (auto se upload)                                           |
| `asset_type`  | enum    | Sim         | `image` \| `video` \| `font` \| `file`                                |
| `description` | string  | Não         | Descrição livre                                                       |
| `role`        | enum    | Não         | `logo` \| `hero` \| `thumbnail` \| `gallery` \| `favicon` \| `custom` |
| `is_active`   | boolean | Sim         | Default: true                                                         |
| `sort_order`  | number  | Não         | Ordem em listagens                                                    |

### Upload R2 (Cloudflare)

- **Direct upload** via `getR2PublicAssetUrl()` + `assignAssetRole`
- **Path inference:** `bucket` + `key` → path R2
- **Validação:** Tipo MIME, tamanho máx (50MB vídeo, 10MB imagem)

---

## Associação de Role (`assignAssetRole`)

### Roles Disponíveis

| Role        | Uso                             | Exemplo                               |
| ----------- | ------------------------------- | ------------------------------------- |
| `logo`      | Logos do site (header, footer)  | `global/logos/LogoDark.svg`           |
| `hero`      | Vídeos/imagens de hero sections | `home/video.manifesto.desk.mp4`       |
| `thumbnail` | Thumbnails de projetos          | `landing-pages/xyz/thumbs/thumb.webp` |
| `gallery`   | Imagens de gallery/case study   | `landing-pages/xyz/gallery/01.webp`   |
| `favicon`   | Favicons                        | `global/logos/favicon.svg`            |
| `custom`    | Uso específico não padronizado  | —                                     |

### Fluxo

```tsx
// 1. Upload asset → R2
// 2. Cria/atualiza registro em `site_assets` (D1)
// 3. assignAssetRole(key, role) → atualiza campo `role`
// 4. Revalida: /, /sobre, /portfolio, /admin/midia
```

---

## Remoção (`removeAsset`)

- **Hard Delete + R2 Cleanup:** Remove o registro de `site_assets` no Cloudflare D1 (ou fallback Supabase) e exclui o objeto físico correspondente no bucket Cloudflare R2 via `deleteFromR2` (exceto quando o arquivo é uma referência estática em `/site.assets/` ou URL externa).
- Revalida rotas públicas (`/`, `/sobre`, `/portfolio`, `/projects`) + `/admin/midia`.

---

## Revalidação Automática

Após create/update/delete:

- `/` (Home)
- `/sobre` (About)
- `/portfolio`
- `/admin/midia`

---

## Auditoria

Todas as mutações em `admin_audit_log`:

- `asset.upsert` | `asset.assign_role` | `asset.delete`
- Actor, timestamp, before/after values

---

## Estado Validado

- ✅ Galeria com busca, filtros, paginação server-side
- ✅ Normalização de registros (chaves inválidas filtradas)
- ✅ Upload R2 direto + assignAssetRole
- ✅ Roles padronizados + validação
- ✅ Revalidação rotas públicas + admin
- ✅ Auditoria completa
- ✅ Build check passa
