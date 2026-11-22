# 🛠️ ADMIN — Protótipo Interativo (v2.0)

**Status:** ✅ Canônico — Sincronizado com produção Cloudflare Workers  
**Última Atualização:** 2026-11-14  
**Stack:** Next.js 16.4.6 • React 19.3.1 • Cloudflare Workers • D1 • R2 CDN • Supabase Auth

---

## Visão Geral

A área `/admin` é o CMS operacional do portfólio para autenticação, gestão de projetos/tags/mídia/landing pages, ferramentas de IA (copy/scene) e auditoria administrativa.

### Princípios Fundamentais

- **Edge-first Auth:** Sessão nativa Cloudflare (`getAdminSession()`) + fallback Supabase
- **ALPA V3 First:** Landing pages usam `BlockEditorV3` + presets canônicos
- **R2 CDN Only:** Assets via `https://assets.portfoliodanilo.com` (Zero Egress)
- **Audit Trail:** Todas as mutações em `admin_audit_log`
- **Role Guard:** `admin` | `owner` | `super_admin` (em `app_metadata`/`user_metadata`)

---

## Arquitetura da Página

### Ordem dos Módulos (Canônica)

| Ordem | Módulo            | Rota                     | Arquivo de Documentação |
| ----- | ----------------- | ------------------------ | ----------------------- |
| 1     | Auth / Login      | `/admin/login`           | `auth-login.md`         |
| 2     | Protected Layout  | `/admin/(protected)/*`   | `protected-layout.md`   |
| 3     | Dashboard         | `/admin`                 | `dashboard.md`          |
| 4     | Trabalhos (CRUD)  | `/admin/trabalhos*`      | `trabalhos.md`          |
| 5     | Tags              | `/admin/tags`            | `tags.md`               |
| 6     | Mídia & Layout    | `/admin/midia`           | `midia.md`              |
| 7     | Landing Pages     | `/admin/landing-pages*`  | `landing-pages.md`      |
| 8     | Settings / Config | `/admin/settings`        | `settings-config.md`    |
| 9     | Copy Agent        | `/admin/copy-agent`      | `copy-agent.md`         |
| 10    | Scene Generator   | `/admin/scene-generator` | `scene-generator.md`    |

---

## Stack & Dependências Críticas

| Camada       | Tecnologia                                                                      |
| ------------ | ------------------------------------------------------------------------------- |
| Framework    | Next.js 16.4.6 (App Router, Turbopack)                                          |
| Runtime      | Cloudflare Workers (`@opennextjs/cloudflare` 1.20.17)                           |
| Database     | Cloudflare D1 (`portfolio-db`) + Supabase Postgres (Auth)                       |
| Storage      | Cloudflare R2 (`portfolio-assets`) via CDN `https://assets.portfoliodanilo.com` |
| Auth         | Supabase SSR (cookies `__session`) + Edge-native session                        |
| Admin Tokens | Tabela `admin_tokens` (OPENAI_API_KEY, etc.)                                    |
| AI           | OpenAI `gpt-4o` (Copy Agent) + DALL-E 3 (Scene Generator)                       |
| Realtime     | Supabase Realtime (fallback)                                                    |

---

## Referências Visuais

| Dispositivo | Arquivo                    |
| ----------- | -------------------------- |
| Desktop     | `LANDING-PAGE-DESKTOP.jpg` |
| Mobile      | `LANDING-PAGE-MOBILE.jpg`  |

---

## Decisões Arquiteturais (ADRs)

| ADR     | Descrição                                                                        |
| ------- | -------------------------------------------------------------------------------- |
| ADR-030 | Edge-native session (`getAdminSession()`) + Supabase fallback                    |
| ADR-031 | `admin_tokens` table substitui `site_settings.openai_api_key`                    |
| ADR-032 | ALPA V3 canônico (`BlockEditorV3` + presets) — Legacy/V1/V2 removidos            |
| ADR-033 | `admin_users` mirror table sincronizada com `auth.users.app_metadata.role`       |
| ADR-034 | `admin_audit_log` para todas as mutações (projects, tags, assets, landing pages) |
| ADR-035 | R2 CDN only para assets — Supabase Storage apenas para Auth                      |

---

## Validação de Qualidade

- ✅ `pnpm run build-check` — 0 erros TypeScript, 0 warnings ESLint
- ✅ `pnpm run build` — rotas compiladas com sucesso
- ✅ Deploy Cloudflare Workers — HTTP/2 200 OK
- ✅ Auth flow: Edge-native → Supabase fallback → OAuth (Google/GitHub) + Magic Link
- ✅ Revalidação automática rotas públicas após mutações
- ✅ Assets servidos via Cloudflare R2 CDN
- ✅ `admin_tokens` + `admin_users` sync funcional
