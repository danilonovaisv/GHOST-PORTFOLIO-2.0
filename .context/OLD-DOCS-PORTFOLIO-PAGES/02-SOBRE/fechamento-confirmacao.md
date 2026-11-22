# Fechamento / Confirmação — Documentação da Seção

**Componente:** `AboutClosing` (`src/components/sobre/sections/AboutClosing.tsx`)  
**Configuração:** `src/config/content.ts` (`ABOUT_CONTENT.closing`)

---

## Objetivo

Reforço da mensagem antes da conversão. Encerramento narrativo da página Sobre.

---

## Layout

### Desktop

- Container: max-width 1680px, padding grid system
- Texto centralizado, largura controlada (~800px max)
- Background: `#040013`

### Mobile

- Padding: `px-6`
- Texto adaptado para largura mobile

---

## Conteúdo

### Título

```
Hoje sou Diretor de Criação, com mais de 12 anos de estrada.
```

- font-display, clamp 40-64px, branco

### Texto (2 parágrafos)

```
Já liderei marcas, agências, eventos e criei experiências para todos os canais.
Agora, quero criar algo que permaneça — com você.
```

- font-body, branco/opacity 90, line-height 1.6

### Ghost Text (Decorativo)

```
ISSO É
GHOST DESIGN
```

- `ISSO É`: text-small, uppercase, tracking-wide, `#4fe6ff`
- `GHOST DESIGN`: font-display, 800, clamp 60-120px, branco, opacity 10-15% (watermark)

---

## CTAs

| CTA        | Label              | Destino                 | Variante                               |
| ---------- | ------------------ | ----------------------- | -------------------------------------- |
| Primário   | `fale comigo`      | `#contact`              | `AntigravityCTA` (pill azul + círculo) |
| Secundário | `baixar currículo` | `/cv-danilo-novais.pdf` | Ghost (outline)                        |

---

## Animações

### Scroll Reveal (Framer Motion)

```tsx
initial={{ opacity: 0, y: 24 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8, ease: GHOST_EASE }}
viewport={{ once: true }}
```

### Ghost Text

- Aparece com delay (0.4s após texto principal)
- Opacity animada: 0 → 0.15

### CTAs

- Stagger: 0.1s entre botões
- Hover: padrão `AntigravityCTA` / `CompoundPillCTA`

---

## Acessibilidade

- Contraste: 21:1 (`#fcffff` sobre `#040013`)
- Semântica: `<section>` + H2
- `prefers-reduced-motion`: fade simples
- Keyboard: CTAs focáveis, ordem lógica

---

## Assets

- Nenhum asset externo necessário
- Ghost Text renderizado via CSS/React

---

## Estado Validado

- ✅ Build check passa
- ✅ CTAs funcionais (anchor + download)
- ✅ Ghost Text não interfere em leitores de tela (opacity baixa + aria-hidden)
