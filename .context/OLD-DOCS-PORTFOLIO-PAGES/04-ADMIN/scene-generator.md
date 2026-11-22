# Scene Generator — Documentação do Módulo

**Rota:** `/admin/scene-generator`  
**Componentes:** Page.tsx com multi-upload + geração de variações  
**Integração:** OpenAI DALL-E 3 (via `admin_tokens` lookup)

---

## Objetivo

Geração de assets visuais (cenas, backgrounds, ilustrações) via IA para uso em projetos/landing pages, com batch de variações e download direto.

---

## Formulário

### Campos

| Campo    | Tipo     | Obrigatório | Detalhes                                         |
| -------- | -------- | ----------- | ------------------------------------------------ |
| `images` | file[]   | Sim         | Multi-upload (até 8 imagens) — base para geração |
| `model`  | select   | Sim         | `dall-e-3` (outros: `unavailable`)               |
| `batch`  | number   | Sim         | 1 a 4 variações por imagem                       |
| `ratio`  | select   | Sim         | `1:1` \| `16:9` \| `9:16` \| `4:5`               |
| `prompt` | textarea | Não         | Prompt adicional para guiar geração              |

### Validação

```tsx
const sceneGeneratorSchema = z.object({
  images: z.array(z.instanceof(File)).min(1).max(8),
  model: z.literal('dall-e-3'),
  batch: z.number().int().min(1).max(4),
  ratio: z.enum(['1:1', '16:9', '9:16', '4:5']),
  prompt: z.string().max(1000).optional(),
});

// Validação de arquivo individual
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
```

---

## Geração (Server Action)

```tsx
// src/app/admin/(protected)/scene-generator/actions.ts
export async function generateScenesAction(data: SceneGeneratorFormData) {
  // 1. Valida Zod + tamanhos/tipos de arquivo
  // 2. Upload imagens base → R2 (site-assets/admin/scene-generator/)
  // 3. Para cada imagem + batch:
  //    a. Chama OpenAI DALL-E 3 (images.edit ou images.generate)
  //    b. Params: image, mask (opcional), prompt, n=batch, size=ratio, quality=hd
  // 4. Download resultados → R2 (site-assets/admin/scene-generator/outputs/)
  // 5. Retorna URLs assinadas + metadados
  // 6. Auditoria: admin_audit_log (scene_generator.generate)
}
```

### Parâmetros DALL-E 3

| Parâmetro | Valor                                                                                                   |
| --------- | ------------------------------------------------------------------------------------------------------- |
| `model`   | `dall-e-3`                                                                                              |
| `n`       | `batch` (1-4)                                                                                           |
| `size`    | Mapeado do ratio: `1024x1024` (1:1), `1792x1024` (16:9), `1024x1792` (9:16), `1024x1024` (4:5 com crop) |
| `quality` | `hd`                                                                                                    |
| `style`   | `vivid` (padrão)                                                                                        |

---

## UI & Download

### Resultado

- Grid de variações geradas (por imagem base)
- Cada variação: preview + botão "Download" (direct R2 URL)
- Metadados: prompt usado, timestamp, custo estimado

### Download

- Direct R2 URL (`https://assets.portfoliodanilo.com/...`)
- Botão "Baixar Todas" → ZIP client-side (JSZip)

---

## Validação de Payload & Tamanhos

| Restrição             | Valor           |
| --------------------- | --------------- |
| Max imagens base      | 8               |
| Max batch por imagem  | 4               |
| Max tamanho arquivo   | 10MB            |
| Tipos permitidos      | JPEG, PNG, WebP |
| Total max por request | 80MB            |

---

## Auditoria & Custos

- **Auditoria:** `admin_audit_log` (`scene_generator.generate`)
- **Custo DALL-E 3 HD:** ~$0.08/imagem (1024x1024) | ~$0.12/imagem (1792x1024)
- **Custo total estimado:** Exibido no rodapé do resultado
- **Rate Limit:** 5 req/min por usuário

---

## Estado Validado

- ✅ Multi-upload até 8 imagens
- ✅ Batch 1-4 variações
- ✅ 4 ratios suportados
- ✅ DALL-E 3 HD generation funcional
- ✅ Download direto R2 + ZIP
- ✅ Auditoria + rate limiting + custo estimado
- ✅ Build check passa
