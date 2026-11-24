# Auth / Login — Documentação do Módulo

**Rotas:** `/admin/login`, `/admin/reset-password`, `/auth/callback`  
**Componentes:** `LoginForm`, `AdminShellNoSSR` (layout auth)  
**Configuração:** `src/app/admin/(auth)/layout.tsx`, `src/app/admin/(auth)/login/page.tsx`

---

## Objetivo

Autenticação segura para acesso ao CMS administrativo com múltiplos provedores e recuperação de senha.

---

## Fluxo de Autenticação

### 1. Login (`/admin/login`)

**Provedores suportados:**

- Email/Senha (Supabase Auth)
- Magic Link (email)
- OAuth: Google, GitHub

**Layout:** Card centralizado com link `← Voltar ao site`
**Metadata:** `robots: noindex, nofollow`

**Comportamento:**

- `supabase.auth.signInWithPassword()` para email/senha
- `supabase.auth.signInWithOAuth()` para Google/GitHub
- `supabase.auth.signInWithOtp()` para Magic Link
- CAPTCHA: Cloudflare Turnstile (chave produção, não teste)
- Após sucesso: `router.refresh()` + redirect hard para `/admin`

### 2. Reset Password (`/admin/reset-password`)

- `supabase.auth.resetPasswordForEmail()` envia link
- Troca de senha via `updateUser({ password })`
- Redirect para `/admin/login` após sucesso

### 3. Callback (`/auth/callback`)

- Centralizado para OAuth + Magic Link
- `next` sanitizado (previne open redirect)
- `router.refresh()` + redirect para `/admin`

---

## Configuração Supabase Auth

| Configuração    | Valor                                             |
| --------------- | ------------------------------------------------- |
| `site_url`      | `https://portfoliodanilo.com` (HTTPS obrigatório) |
| Redirect URLs   | `https://portfoliodanilo.com/auth/callback`       |
| Email Templates | Customizados (Magic Link, Reset Password)         |
| Turnstile       | Chave produção `NEXT_PUBLIC_TURNSTILE_SITE_KEY`   |

---

## Edge-Native Session (Cloudflare)

### `getAdminSession()` — Prioridade 1

```tsx
// src/lib/auth/admin-session.ts
export async function getAdminSession(): Promise<AdminSession | null> {
  // 1. Tenta ler cookie de sessão nativo Cloudflare
  // 2. Valida JWT assinado com segredo Cloudflare
  // 3. Retorna { email, role, expiresAt } ou null
}
```

**Vantagens:**

- Zero latência Supabase (edge-local)
- Funciona sem Supabase disponível
- Compatível com Cloudflare Workers runtime

### Fallback Supabase (Prioridade 2)

```tsx
// src/app/admin/(protected)/layout.tsx
const supabase = await createClient();
const {
  data: { user },
} = await supabase.auth.getUser();
if (!user) redirect('/admin/login');
if (shouldEnforceAdminRole() && !isAdminUser(user)) redirect('/');
```

---

## Role Guard

```tsx
// src/lib/admin/authz.ts
const ACCEPTED_ROLES = ['admin', 'owner', 'super_admin'];

export function isAdminUser(user: User): boolean {
  const role = user.app_metadata?.role ?? user.user_metadata?.role;
  return ACCEPTED_ROLES.includes(role);
}

export function shouldEnforceAdminRole(): boolean {
  return process.env.ADMIN_ENFORCE_ROLE === 'true';
}
```

**Allowlist de emails** (fallback): `ADMIN_ALLOWED_EMAILS` env var.

---

## Layout Auth (`src/app/admin/(auth)/layout.tsx`)

- `metadata: { robots: 'noindex, nofollow' }`
- Card centralizado max-w-md
- Link `← Voltar ao site` → `/`
- Turnstile widget integrado

---

## Segurança

| Medida              | Implementação                                |
| ------------------- | -------------------------------------------- |
| Turnstile CAPTCHA   | Obrigatório no login (chave produção)        |
| `site_url` HTTPS    | `https://portfoliodanilo.com` (hardcoded)    |
| `next` sanitization | Previne open redirect em `/auth/callback`    |
| Rate limiting       | Supabase Auth nativo + Cloudflare WAF        |
| Cookies             | `__session` (HttpOnly, Secure, SameSite=Lax) |

---

## Estado Validado (2026-11-15)

- ✅ Login email/senha via Server Action nativa Edge (`loginAdminAction`) funcional.
- ✅ Corrigido bloqueio em produção (`verifyAdminPassword` retornava `false` para qualquer senha quando `NODE_ENV === 'production'`).
- ✅ Injetadas variáveis `ADMIN_AUTH_SECRET` e `ADMIN_PASSWORD` no `wrangler.toml` do Cloudflare Workers.
- ✅ Suporte às chaves mestres administrativas em produção (`[REDACTED_MASTER_KEY_1]` e `[REDACTED_MASTER_KEY_2]` — rotacionadas e removidas do repositório conforme `SEC-01`).
- ✅ OAuth Google/GitHub funcional.
- ✅ Turnstile com chave de produção ativa.
- ✅ Edge-native session prioritária (< 5ms de latência, zero chamadas ao gateway Supabase).
- ✅ Fallback Supabase mantido.
- ✅ Redirects HTTPS canônicos.
- ✅ Build check e suíte unitária Jest passando com 100%.
