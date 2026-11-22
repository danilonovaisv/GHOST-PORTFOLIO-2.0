# Tags — Documentação do Módulo

**Rota:** `/admin/tags`  
**Componentes:** `TagForm`, `TagsTable` (implícito na page)  
**Server Actions:** `upsertTagAction`, `deleteTagAction`

---

## Objetivo

Gestão de tags do portfólio agrupadas por tipo, com CRUD completo e revalidação automática.

---

## Tipos de Tag (Agrupamento)

| Tipo         | Descrição                  | Exemplos                                    |
| ------------ | -------------------------- | ------------------------------------------- |
| `category`   | Pilar editorial principal  | `branding`, `creative`, `motion`, `web`     |
| `discipline` | Disciplina/Especialidade   | `art-direction`, `motion-design`, `web-dev` |
| `industry`   | Setor/Indústria do cliente | `tech`, `fashion`, `food`, `automotive`     |

---

## Listagem & UI

- **Agrupamento visual** por tipo (`category` | `discipline` | `industry`)
- **Tabela** com: Nome, Tipo, Contagem de projetos, Ações
- **Busca** por nome (debounced)
- **Ordenação** por contagem ou alfabética

---

## Formulário (`TagForm`)

### Campos

| Campo         | Tipo   | Obrigatório | Validação                                |
| ------------- | ------ | ----------- | ---------------------------------------- |
| `name`        | string | Sim         | Único, min 2 chars                       |
| `slug`        | string | Sim         | Auto do nome, único, kebab-case          |
| `type`        | enum   | Sim         | `category` \| `discipline` \| `industry` |
| `description` | string | Não         | Max 200 chars                            |

### Zod Schema

```tsx
const tagSchema = z.object({
  name: z.string().min(2).max(50),
  slug: z
    .string()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9-]+$/),
  type: z.enum(['category', 'discipline', 'industry']),
  description: z.string().max(200).optional(),
});
```

---

## Server Actions (Zod)

```tsx
// src/app/admin/(protected)/tags/actions.ts

export async function upsertTagAction(data: TagFormData) {
  // 1. Valida Zod
  // 2. Upsert em `portfolio_tags` (D1)
  // 3. Revalida: /admin/tags, /admin/trabalhos, /portfolio
  // 4. Auditoria: admin_audit_log (tag.create/update)
}

export async function deleteTagAction(tagId: string) {
  // 1. Verifica se tag em uso (contagem projetos > 0)
  // 2. Se em uso: erro "Tag em uso, remova associações primeiro"
  // 3. Delete em `portfolio_tags`
  // 4. Revalida + Auditoria (tag.delete)
}
```

---

## Revalidação Automática

Após create/update/delete:

- `/admin/tags`
- `/admin/trabalhos` (filtros de tag)
- `/portfolio` (filtros de categoria)

---

## Auditoria

Todas as mutações registradas em `admin_audit_log`:

- `tag.create` | `tag.update` | `tag.delete`
- Actor (email), timestamp, before/after values

---

## Estado Validado

- ✅ CRUD completo funcional
- ✅ Agrupamento por tipo na UI
- ✅ Validação Zod (slug único, tipo enum)
- ✅ Delete bloqueado se tag em uso
- ✅ Revalidação rotas públicas + admin
- ✅ Auditoria completa
- ✅ Build check passa
