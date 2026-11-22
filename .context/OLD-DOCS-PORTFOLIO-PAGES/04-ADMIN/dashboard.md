# Dashboard — Documentação do Módulo

**Rota:** `/admin` (page.tsx)  
**Componentes:** `StatCard`, `AdminShell` (layout)

---

## Objetivo

Visão geral métricas do portfólio + links rápidos para gestão.

---

## Métricas Exibidas (4 Cards)

| Card                      | Fonte                                                      | Descrição                        |
| ------------------------- | ---------------------------------------------------------- | -------------------------------- |
| **Total de Projetos**     | `portfolio_projects` (count)                               | Contagem total de registros      |
| **Total de Tags**         | `portfolio_tags` (count)                                   | Contagem total de tags           |
| **Destaque na Home**      | `portfolio_projects` (filter `home_featured.enabled=true`) | Projetos marcados para Home      |
| **Destaque no Portfólio** | `portfolio_projects` (filter `featured_on_portfolio=true`) | Projetos marcados para Portfolio |

---

## Implementação

```tsx
// src/app/admin/(protected)/page.tsx
const supabase = await createAdminClient();

const [projectsCount, tagsCount, featuredHomeCount, featuredPortfolioCount] =
  await Promise.all([
    supabase
      .from('portfolio_projects')
      .select('*', { count: 'exact', head: true }),
    supabase.from('portfolio_tags').select('*', { count: 'exact', head: true }),
    supabase
      .from('portfolio_projects')
      .select('*', { count: 'exact', head: true })
      .eq('home_featured->enabled', true),
    supabase
      .from('portfolio_projects')
      .select('*', { count: 'exact', head: true })
      .eq('featured_on_portfolio', true),
  ]);
```

**StatCard Component:**

```tsx
// src/components/admin/StatCard.tsx
interface StatCardProps {
  label: string;
  value: number | string;
  icon: React.ReactNode;
  href?: string; // Link rápido para gestão
}
```

---

## Links Rápidos

| Card                  | Link Rápido  | Rota                                         |
| --------------------- | ------------ | -------------------------------------------- |
| Total de Projetos     | "Gerenciar"  | `/admin/trabalhos`                           |
| Total de Tags         | "Gerenciar"  | `/admin/tags`                                |
| Destaque na Home      | "Configurar" | `/admin/trabalhos?filter=featured-home`      |
| Destaque no Portfólio | "Configurar" | `/admin/trabalhos?filter=featured-portfolio` |

---

## Layout

- Grid 2x2 (desktop) / 1x4 (mobile)
- `StatCard` com ícone + valor grande + label
- Link "Gerenciar" / "Configurar" navega para módulo correspondente
- Loading skeleton durante fetch

---

## Performance

- `dynamic = 'force-dynamic'` (dados sempre frescos)
- `fetchCache = 'force-no-store'`
- Queries paralelas com `Promise.all`
- Admin client (service role) para contagens exatas

---

## Estado Validado

- ✅ 4 cards renderizam com valores corretos
- ✅ Links rápidos navegam para módulos corretos
- ✅ Loading skeleton durante fetch
- ✅ Build check passa
