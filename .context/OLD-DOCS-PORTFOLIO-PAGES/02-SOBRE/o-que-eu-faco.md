# O Que Eu Faço — Documentação da Seção

**Componente:** `AboutWhatIDo` (`src/components/sobre/sections/AboutWhatIDo.tsx`)  
**Dados:** `src/config/content.ts` (`ABOUT_CONTENT.whatIDo`)  
**Animação:** GSAP ScrollTrigger (scroll horizontal)

---

## Objetivo

Transformar serviços em sequência visual progressiva com animação horizontal guiada pelo scroll.

---

## Identidade Visual

| Elemento  | Cor       |
| --------- | --------- |
| Fundo     | `#040013` |
| Cards     | `#0048ff` |
| Texto     | `#ffffff` |
| Numeração | `#8705f2` |

---

## Título (Centralizado)

```text
Do insight ao impacto.
Mesmo quando você não percebe.
```

- `font-display` para título, `font-h2` para subtítulo
- Font-size: 44–48px (clamp)
- Line-height: 1.2
- Cores: "Do" / "ao impacto." → branco; "insight" / "impacto" → `#0048ff`
- Margens: 64–80px topo, 48–64px bottom até cards
- Max-width: 800px, centralizado

---

## Layout Desktop (≥1024px)

- Altura: ~100vh
- Container: max-width 1680px, padding grid system
- Cards em linha única (`flex-row`), 7 blocos sem wrap
- Overflow-x auto com `scrollbar-hide`

```tsx
<div className="flex flex-row gap-6 overflow-x-auto scrollbar-hide">
  {services.map((service, index) => (
    <article
      key={index}
      className="min-w-[320px] min-h-[140px] bg-bluePrimary rounded-2xl p-6 flex items-center gap-4"
    >
      <span className="text-4xl font-black text-[#8705f2]">
        {String(index + 1).padStart(2, '0')}
      </span>
      <p className="text-body text-white">
        <strong className="text-blueAccent">{service.keyword}</strong>
        {service.description}
      </p>
    </article>
  ))}
</div>
```

### Cards

- Min-width: 320px
- Min-height: 140px
- Padding: 24px
- Border-radius: 16px
- Background: `#0048ff`
- Display: flex, align-items: center
- Gap interno: 16px

### Numeração

- Cor: `#8705f2`
- Peso: 800 (Black)
- Display inline prefix

---

## Animação (Scroll Driven — GSAP)

```tsx
gsap.from('.service-card', {
  x: '120vw',
  opacity: 0,
  stagger: 0.06,
  scrollTrigger: {
    trigger: '.services-section',
    start: 'top center',
    end: 'bottom center',
    scrub: 1,
  },
});
```

| Propriedade | Valor                |
| ----------- | -------------------- |
| Origem X    | `+120vw`             |
| Destino X   | `0`                  |
| Opacidade   | `0 → 1`              |
| Stagger     | `0.06s`              |
| Técnica     | GSAP + ScrollTrigger |

---

## Layout Mobile (≤768px)

- Coluna vertical (`flex-col`)
- Gap: 12px
- Cards 100% largura
- Altura: 70–90px
- Padding: 18px
- Border-radius: 12px

### Animação Mobile (Viewport-based — Framer Motion)

```tsx
<motion.article
  initial={{ x: 80, opacity: 0 }}
  whileInView={{ x: 0, opacity: 1 }}
  transition={{ duration: 0.4, delay: index * 0.1 }}
  viewport={{ once: true }}
>
```

| Propriedade       | Valor                 |
| ----------------- | --------------------- |
| Origem X          | `+80px`               |
| Destino X         | `0`                   |
| Duração           | `0.4s`                |
| Delay progressivo | `index * 0.1`         |
| Trigger           | Intersection Observer |

---

## Conteúdo (7 Serviços)

| #   | Keyword                     | Description                     |
| --- | --------------------------- | ------------------------------- |
| 1   | **Direção**                 | criativa que organiza o caos    |
| 2   | **Design**                  | estratégico que guia decisões   |
| 3   | **Identidades**             | que permanecem na memória       |
| 4   | **Campanhas**               | multicanais com lógica e emoção |
| 5   | **Branding**                | que não grita — mas marca       |
| 6   | **Inteligência Artificial** | aplicada à criação              |
| 7   | **Liderança Criativa**      | com visão e método              |

**Regra:** Palavra-chave inicial em `#4fe6ff` (blueAccent), complemento em branco.

---

## Marquee (Marca d'água animada)

Texto contínuo: `DIREÇÃO CRIATIVA` • `DESIGN ESTRATÉGICO` • `IDENTIDADES` • `CAMPANHAS` • `BRANDING` • `INTELIGÊNCIA ARTIFICIAL` • `LIDERANÇA CRIATIVA`

---

## Acessibilidade

- `<h2>` para título da seção
- Cards como `<article>` com `aria-label` descritivo
- Contraste AA/AAA verificado
- Navegação por teclado funcional
- `prefers-reduced-motion` respeitado (desabilita scroll horizontal, usa fade-in vertical)

---

## Notas Técnicas

- `transform: translateX()` para performance (GPU)
- `will-change: transform` apenas durante animação
- Evitar sombras pesadas (performance mobile)
- Código modular: `AboutWhatIDo.tsx` isolado
- Marquee implementada via CSS animation (infinite linear)

---

## Assets

- Nenhum asset externo necessário (cards usam cor sólida + tipografia)
- Numeração e textos renderizados via React
