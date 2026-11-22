# Settings / Config — Documentação do Módulo

**Rotas:** `/admin/settings`, `/admin/config` (redirect)  
**Componentes:** Page.tsx com tabs (Credenciais, Tokens Admin, Usuários ADMIN)  
**Server Actions:** CRUD `admin_tokens`, CRUD `admin_users`, health checks

---

## Objetivo

Painel de configurações globais: saúde de credenciais, gestão de tokens administrativos, gestão de usuários ADMIN e testes de integração.

---

## Tabs

### 1. Credenciais (Health Checks)

| Check                 | Implementação                                           |
| --------------------- | ------------------------------------------------------- |
| **Supabase URL**      | `process.env.NEXT_PUBLIC_SUPABASE_URL` válido           |
| **Supabase Anon Key** | `process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY` válido      |
| **OpenAI API Key**    | Resolvida via `admin_tokens` → `site_settings` fallback |
| **R2 CDN**            | `NEXT_PUBLIC_R2_PUBLIC_URL` acessível                   |
| **D1 Database**       | Conexão `portfolio-db` funcional                        |

**UI:** Cards com status ✅/❌ + latência (ms)

---

### 2. Tokens Admin (`admin_tokens` table)

**Schema:**

```sql
CREATE TABLE admin_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  provider TEXT NOT NULL, -- 'openai', 'dalle', etc.
  description TEXT,
  secret TEXT NOT NULL, -- criptografado
  status TEXT DEFAULT 'active', -- 'active' | 'revoked' | 'expired'
  environment TEXT DEFAULT 'production',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  created_by UUID REFERENCES auth.users(id),
  updated_by UUID REFERENCES auth.users(id)
);
```

**RLS:** Apenas `public.is_admin()`

**CRUD Completo:**

- **Create:** Nome, provider, description, secret (input masked)
- **Read:** Lista com status, provider, environment
- **Update:** Status (active/revoked), description
- **Delete:** Soft delete (status = 'revoked')

**Teste OpenAI:** Botão "Testar" chama `openai.models.list()` com token selecionado

---

### 3. Usuários ADMIN (`admin_users` mirror)

**Modelo Operacional:**

| Fonte                           | Campo                                                            |
| ------------------------------- | ---------------------------------------------------------------- |
| **Verdade operacional (login)** | `auth.users.app_metadata.role`                                   |
| **Espelho administrativo**      | `public.admin_users` (id, email, name, role, status, created_at) |

**Ações Disponíveis:**

| Ação                 | Descrição                                                                             |
| -------------------- | ------------------------------------------------------------------------------------- |
| **Convidar Admin**   | Envia email para `supabase.auth.admin.inviteUserByEmail()`                            |
| **Promover Usuário** | Existente → `app_metadata.role = 'admin'` + sync `admin_users`                        |
| **Editar**           | Nome, email, role (`admin`                                                            | `owner` | `super_admin`), status |
| **Remover Acesso**   | `app_metadata.role = null` + `admin_users.status = 'revoked'` (não exclui conta Auth) |

**Proteção:** Impede remoção/rebaixamento do último `owner`

---

## Lookup de Runtime (OpenAI)

```tsx
// src/lib/admin/settings.ts
async function getOpenAIKey(): Promise<string> {
  // 1. Env var: OPENAI_API_KEY
  // 2. admin_tokens (provider='openai', status='active')
  // 3. Fallback legado: site_settings.openai_api_key
}
```

---

## Auditoria & Revalidação

- **Todas as mutações:** `admin_audit_log` (`admin_token.create/update/delete`, `admin_user.invite/promote/edit/revoke`)
- **Revalidação:** `/admin/settings`, `/admin/config`

---

## Redirect `/admin/config`

```tsx
// src/app/admin/config/page.tsx
export default function ConfigPage() {
  redirect('/admin/settings');
}
```

---

## Estado Validado

- ✅ Health checks funcionais (Supabase, OpenAI, R2, D1)
- ✅ `admin_tokens` CRUD + teste OpenAI
- ✅ `admin_users` mirror sync + invite/promote/edit/revoke
- ✅ Proteção último owner
- ✅ Lookup OpenAI: env → admin_tokens → site_settings (fallback)
- ✅ Auditoria completa
- ✅ Build check passa
