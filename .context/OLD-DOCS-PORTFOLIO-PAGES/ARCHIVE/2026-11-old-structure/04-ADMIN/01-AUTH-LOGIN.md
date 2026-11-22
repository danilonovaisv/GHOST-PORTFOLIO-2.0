# 01-AUTH-LOGIN

## 0. Estrutura de arquivos da sessão

- `src/app/admin/(auth)/layout.tsx`
- `src/app/admin/(auth)/login/page.tsx`
- `src/components/admin/LoginForm.tsx`
- `src/lib/auth/admin-actions.ts`
- `src/lib/auth/admin-session.ts`
- `src/lib/supabase/auth-actions.ts`

## 1. Objetivo da sessão

Controlar entrada no CMS com autenticação server-side nativa de alta performance (Web Crypto HMAC-SHA256 Edge Runtime) e experiência de login enxuta, desacoplada da infraestrutura paga do Supabase Auth.

## 2. Estrutura

- Layout isolado para auth com card central seguindo o Ghost Design System.
- Página de login client-side com fallback `Suspense`.
- `LoginForm.tsx` consome Server Action `loginAdminAction` com cookie HttpOnly seguro `__session`.

## 3. Acessibilidade e SEO

- Robots `noindex/nofollow` no grupo auth.
- Fluxo claro de foco visual no formulário e atributos `autoComplete` nos campos de e-mail e senha.
- Feedback de erro explícito com mensagens acessíveis via `aria-live`.

## 4. Considerações técnicas

- **Autenticação Edge Nativa:** Migrada de Supabase Auth para assinatura HMAC-SHA256 via Web Crypto API nativa (`crypto.subtle`), eliminando chamadas externas e problemas de cota de egress (`HTTP 402`).
- Cookie de sessão gravado sob `__session` com `httpOnly`, `sameSite: 'lax'`, `secure: true` (compatível com Cloudflare Workers e Firebase Hosting SSR).
- Fallback seguro para Supabase Auth mantido caso haja necessidade de sincronização retroativa.
- Validação estrita de credenciais com e-mails autorizados em `getAllowedAdminEmails()`.

## 5. Histórico de Atualizações

- **2026-11-13 (Migração Cloudflare & Edge Auth):**
  - Resolvido o erro `SYSTEM_ERR: RAW_EXCEPTION - LOAD FAILED` provocado pelo bloqueio de egress do gateway Supabase.
  - Criadas Server Actions `loginAdminAction` e `logoutAdminAction`.
  - Sessão validada a nível de Edge (< 5ms) no middleware e layout protegido.
