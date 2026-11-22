# Protected Layout — Documentação do Módulo

**Rota:** `/admin/(protected)/*`  
**Layout:** `src/app/admin/(protected)/layout.tsx`  
**Shell:** `AdminShellNoSSR` + `AdminShell`

---

## Objetivo

Layout protegido com role guard, shell responsivo (sidebar + mobile sheet) e navegação completa do CMS.

---

## Proteção de Rota (`src/app/admin/(protected)/layout.tsx`)

```tsx
export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const runtime = 'nodejs';

// 1. Edge-native session (prioridade)
const nativeSession = await getAdminSession();
if (nativeSession) {
  return (
    <AdminShellNoSSR userEmail={nativeSession.email} missingServiceRole={false}>
      {children}
    </AdminShellNoSSR>
  );
}

// 2. Fallback Supabase
const supabase = await createClient();
const {
  data: { user },
} = await supabase.auth.getUser();
if (!user) redirect('/admin/login');
if (shouldEnforceAdminRole() && !isAdminUser(user)) redirect('/');

const missingServiceRole = !isServiceRoleConfigured();
return (
  <AdminShellNoSSR
    userEmail={user.email}
    missingServiceRole={missingServiceRole}
  >
    {children}
  </AdminShellNoSSR>
);
```

**Ordem de prioridade:**

1. Edge-native session (`getAdminSession()`) — zero latência
2. Supabase Auth (`getUser()`) — fallback robusto
3. Role enforcement (`ADMIN_ENFORCE_ROLE`)

---

## AdminShellNoSSR (`src/components/admin/AdminShellNoSSR.tsx`)

**Props:**

```tsx
interface AdminShellNoSSRProps {
  children: React.ReactNode;
  userEmail?: string;
  missingServiceRole: boolean;
}
```

**Responsabilidades:**

- Renderiza `AdminShell` (Client Component)
- Passa `userEmail` + `missingServiceRole`
- Evita SSR no shell (Client Component boundary)

---

## AdminShell (`src/components/admin/AdminShell.tsx`)

### Desktop — Sidebar

| Item            | Rota                     | Ícone           |
| --------------- | ------------------------ | --------------- |
| Dashboard       | `/admin`                 | LayoutDashboard |
| Trabalhos       | `/admin/trabalhos`       | Briefcase       |
| Tags            | `/admin/tags`            | Tags            |
| Mídia & Layout  | `/admin/midia`           | Image           |
| Landing Pages   | `/admin/landing-pages`   | FileText        |
| Configurações   | `/admin/settings`        | Settings        |
| Copy Agent      | `/admin/copy-agent`      | Bot             |
| Scene Generator | `/admin/scene-generator` | Sparkles        |

**Ações Globais (bottom):**

- `Ir para o Site` → `/` (nova aba)
- `Sair` → Server Action `signOut()`

### Mobile — Sheet

- Botão hambúrguer abre `Sheet` (Radix UI)
- Lista de navegação vertical
- Fechamento automático ao navegar
- Safe-area inset respected

---

## Navegação (`src/config/admin-navigation.ts`)

```tsx
export const ADMIN_NAVIGATION = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/trabalhos', label: 'Trabalhos', icon: Briefcase },
  { href: '/admin/tags', label: 'Tags', icon: Tags },
  { href: '/admin/midia', label: 'Mídia & Layout', icon: Image },
  { href: '/admin/landing-pages', label: 'Landing Pages', icon: FileText },
  { href: '/admin/settings', label: 'Configurações', icon: Settings },
  { href: '/admin/copy-agent', label: 'Copy Agent', icon: Bot },
  { href: '/admin/scene-generator', label: 'Scene Generator', icon: Sparkles },
] as const;
```

---

## Server Access Centralizado (`src/lib/admin/server-access.ts`)

```tsx
export async function requireAdminAccess() {
  // 1. Valida sessão + role
  // 2. Tenta client admin (service role)
  // 3. Fallback: request-scoped client
  // Retorna: { supabase, user, isAdmin }
}
```

**Usado em:** Server Actions, páginas protegidas, API routes admin.

---

## Metadata & SEO

```tsx
export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true },
};
```

- `noindex, nofollow, nocache` em todas as rotas admin
- Previne indexação acidental

---

## Estado Validado

- ✅ Edge-native session prioritária (Cloudflare Workers)
- ✅ Fallback Supabase robusto
- ✅ Role guard: `admin` | `owner` | `super_admin`
- ✅ Sidebar desktop + Sheet mobile responsivo
- ✅ Navegação centralizada em config
- ✅ `noindex` em todas as rotas
- ✅ Server access centralizado para actions
- ✅ Build check passa
