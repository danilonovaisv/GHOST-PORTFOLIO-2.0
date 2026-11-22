# O Que Me Move — Documentação da Seção

**Componentes:** `ManifestoScrollSection` (`src/components/sobre/sections/ManifestoScrollSection.tsx`), `WhatMovesMeBackground` (`src/components/sobre/beliefs/WhatMovesMeBackground.tsx` — R3F)  
**Configuração:** `src/config/content.ts` (`ABOUT_CONTENT.beliefs`)

---

## Objetivo

Valores e filosofia criativa através de stagger animado de letras em CSS + background atmosférico R3F.

---

## Layout

### Desktop

- Container: max-width 1680px, padding grid system
- Texto centralizado, largura controlada
- Background: R3F canvas full-screen atrás do texto (`z-30`)

### Mobile

- Stack vertical
- Texto adaptado para largura mobile
- Background R3F simplificado (densidade reduzida)

---

## Conteúdo (6 Crenças)

| #   | Texto                                       | Highlight |
| --- | ------------------------------------------- | --------- |
| 1   | Um vídeo que **respira**.                   | respira   |
| 2   | Uma marca que se **reconhece**.             | reconhece |
| 3   | Um detalhe que **fica**.                    | fica      |
| 4   | **Crio** para gerar presença.               | Crio      |
| 5   | Mesmo quando **não** estou ali.             | Mesmo     |
| 6   | Mesmo quando **ninguém percebe o esforço**. | Mesmo     |

---

## Animação de Texto (CSS Stagger)

```css
.manifesto-word {
  opacity: 0;
  transform: translateY(1.2em);
  animation: manifesto-reveal 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes manifesto-reveal {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Stagger via animation-delay */
.manifesto-word:nth-child(1) {
  animation-delay: 0ms;
}
.manifesto-word:nth-child(2) {
  animation-delay: 100ms;
}
.manifesto-word:nth-child(3) {
  animation-delay: 200ms;
}
/* ... */
```

- `prefers-reduced-motion`: Remove animation, `opacity: 1` imediato

---

## Background R3F — `WhatMovesMeBackground`

### Tecnologia

- React Three Fiber + Three.js
- Shader customizado (partículas atmosféricas)
- Canvas full-screen atrás do texto (`z-30`)

### Comportamento

- Partículas flutuantes lentas (atmosfera Ghost)
- Reactividade sutil ao scroll (parallax y < 15%)
- Desktop: densidade alta | Mobile: densidade baixa

### Reduced Motion

- `useMotionGate` desabilita animação contínua
- Canvas estático com gradiente CSS fallback

---

## Acessibilidade

- Texto semântico: `<section>` + `<p>` para cada crença
- Contraste: 21:1 (`#fcffff` sobre `#040013`)
- `prefers-reduced-motion`: Desabilita stagger CSS + R3F animation
- Canvas: `aria-hidden="true"` (decorativo)

---

## Assets

- Nenhum asset externo (texto renderizado via React)
- Background R3F procedural (sem texturas externas)

---

## Estado Validado

- ✅ Stagger CSS suave, sem layout shift
- ✅ R3F 60 FPS desktop, fallback mobile
- ✅ Reduced motion: texto imediato + canvas estático
