# Copy Agent — Documentação do Módulo

**Rota:** `/admin/copy-agent`  
**Componentes:** Page.tsx com formulário orientado a geração de copy  
**Integração:** OpenAI `gpt-4o` (via `admin_tokens` lookup)

---

## Objetivo

Geração assistida de copy para projetos/landing pages usando IA, com anexos opcionais de imagens para contexto visual.

---

## Formulário

### Campos

| Campo            | Tipo     | Obrigatório | Detalhes                                                   |
| ---------------- | -------- | ----------- | ---------------------------------------------------------- |
| `projectName`    | string   | Sim         | Nome do projeto/campanha                                   |
| `brief`          | textarea | Sim         | Briefing detalhado (objetivo, público, tom)                |
| `keyMessages`    | textarea | Não         | Mensagens-chave obrigatórias                               |
| `targetAudience` | string   | Não         | Público-alvo                                               |
| `tone`           | select   | Não         | `professional` \| `creative` \| `minimal` \| `bold`        |
| `format`         | select   | Não         | `landing-page` \| `social-post` \| `email` \| `case-study` |
| `attachments`    | file[]   | Não         | Até 4 imagens (R2 upload) — contexto visual                |

### Validação Zod

```tsx
const copyAgentSchema = z.object({
  projectName: z.string().min(2).max(100),
  brief: z.string().min(50).max(5000),
  keyMessages: z.string().max(2000).optional(),
  targetAudience: z.string().max(200).optional(),
  tone: z.enum(['professional', 'creative', 'minimal', 'bold']).optional(),
  format: z
    .enum(['landing-page', 'social-post', 'email', 'case-study'])
    .optional(),
  attachments: z.array(z.instanceof(File)).max(4).optional(),
});
```

---

## Geração (Server Action)

```tsx
// src/app/admin/(protected)/copy-agent/actions.ts
export async function generateCopyAction(data: CopyAgentFormData) {
  // 1. Valida Zod
  // 2. Upload anexos → R2 (site-assets/admin/copy-agent/)
  // 3. Monta prompt estruturado (system + user)
  // 4. Chama OpenAI gpt-4o (via admin_tokens lookup)
  // 5. Retorna Markdown formatado
  // 6. Auditoria: admin_audit_log (copy_agent.generate)
}
```

### Prompt Estruturado (System)

```
Você é um Creative Director sênior especializado em copy para portfólios de design/branding.
Gere copy profissional, estratégica e alinhada ao briefing.
Formato de saída: Markdown com seções claras (Headline, Subheadline, Body, CTAs).
```

---

## Saída & UI

- **Resultado:** Renderizado em Markdown (prose) com destaque de sintaxe
- **Botão "Copiar":** `navigator.clipboard.writeText()`
- **Botão "Regenerar":** Re-executa com mesmo input
- **Histórico:** Últimas 5 gerações salvas em localStorage (client-side)

---

## Anexo de Imagens (Contexto Visual)

- Upload via `MediaAssetField` → R2 (`site-assets/admin/copy-agent/`)
- Máximo 4 arquivos
- Enviadas como base64 no prompt (vision) ou referenciadas por URL
- Preview no formulário antes de gerar

---

## Auditoria & Rate Limiting

- **Auditoria:** `admin_audit_log` (`copy_agent.generate`)
- **Rate Limit:** 10 req/min por usuário (Supabase Realtime + middleware)
- **Custo estimado:** Exibido no rodapé do resultado (~$0.02/geração)

---

## Estado Validado

- ✅ Formulário completo com validação Zod
- ✅ Geração gpt-4o funcional (via admin_tokens)
- ✅ Anexos R2 (até 4 imagens)
- ✅ Output Markdown + botão copiar
- ✅ Rate limiting + auditoria
- ✅ Build check passa
