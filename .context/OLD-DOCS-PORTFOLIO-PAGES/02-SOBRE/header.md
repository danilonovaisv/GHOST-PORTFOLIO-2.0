# Header (SOBRE) — Documentação da Seção

**Componente:** `SiteHeader` (reuso global)  
**Arquivo:** `src/components/layout/header/SiteHeader.tsx`

---

## Comportamento

Idêntico à página Home. Reutiliza o componente global `SiteHeader` com instância específica para `/sobre`.

### Desktop

- Logo à esquerda
- Navegação à direita: Home, **Sobre** (ativo), Portfólio, Contato
- Link ativo (`/sobre`) destacado em `#0048ff`
- Fundo translúcido sobre vídeo hero
- Borda inferior sutil em `#0048ff`

### Mobile

- Logo à esquerda
- Ícone menu (hambúrguer) à direita
- Menu overlay escuro ocupando tela inteira

### Scroll

- Pode fixar no topo com fundo mais sólido
- Sem efeitos de scale/bounce

---

## Estado Ativo

- `NAVIGATION.header` items: `home`, `sobre`, `portfolio`, `contato`
- Link `sobre` recebe `aria-current="page"` + cor `#0048ff`
- Compartilha lógica de troca de logo (`headerLight`/`headerDark`) baseada em `isOnLightSection`

---

## Referência

Ver [`01-HOME-NEW/header.md`](../01-HOME-NEW/header.md) para documentação completa do componente.
