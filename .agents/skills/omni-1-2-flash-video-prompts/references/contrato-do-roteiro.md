# Contrato do roteiro e conferência

## Direção de cena

- Em cenas de ação, escreva de forma observável. Troque “movimento dinâmico” por sujeito, verbo, direção, interação e resultado.
- Quando o primeiro quadro for crítico, verifique a composição da imagem antes de usá-la como quadro inicial. Com ingredientes, indique o estado de abertura no prompt e confira a renderização.
- Em uma cena com mascote, defina o percurso em relação ao protagonista, a altura e a reação ao destaque. Evite que o percurso esconda um rosto ou um objeto que precisa ficar legível.
- Em transições, compare identidade, figurino, ângulo, eixo, escala, exposição, posição e vetor de movimento. Reuse o mesmo arquivo de quadro quando os modos dos dois clipes permitirem. Com ingredientes, reapresente as invariantes e use uma correspondência visual planejada na montagem.
- Para diálogo, declare locutor e idioma e mantenha o texto aprovado entre aspas. Para looping, planeje correspondência de imagem, movimento e som entre fim e início. Faça a revisão visual no vídeo exportado.

## Manifesto local

O manifesto descreve o roteiro para automação e validação. Os nomes abaixo são do manifesto e independem da API. Consulte o [exemplo GHOST](../assets/exemplo-ghost.json) para um documento preenchido.

| Campo | Valores ou regra |
| --- | --- |
| `surface` | `flow`, `gemini_api`, `google_cloud` ou `evolink` |
| `model` | `Omni Flash 1.2` para Flow e `gemini-omni-1.2-flash` para Gemini API. Nos demais, use o rótulo confirmado da plataforma. |
| `flow_plan` | `unknown`, `free` ou `paid`. Use `paid` só após confirmar a assinatura. |
| `scenes` | Lista de clipes na ordem de entrega. |
| `id`, `title`, `mode` | Identificador único, título e um dos modos `text`, `ingredients`, `first_frame`, `first_last`, `edit` ou `extend`. |
| `duration_s`, `ratio` | Segundos inteiros positivos (acréscimo em `extend`) e `16:9` ou `9:16`. |
| `references` | Lista de objetos com `asset`, `role` e `kind`. Tipos do manifesto: `image`, `video`, `character` e `voice`. Papéis reservados: `first_frame`, `last_frame`, `source_video`. Em ingredientes do Flow, um `asset` iniciado por `@` deve aparecer no prompt com o mesmo nome. |
| `start_state`, `end_state` | Rótulos ou descrições dos estados aprovados. |
| `join_from_previous` | `match` exige estado textual igual ao final anterior. `cut` permite mudança planejada. O primeiro clipe usa `cut`. |
| `beats` | Lista opcional de objetos `start`, `end`, `action`. Use segundos numéricos relativos e consecutivos. |
| `audio`, `text_policy`, `prompt` | Strings preenchidas. O prompt deve estar pronto para colar. |

Para `edit` ou `extend`, represente o vídeo existente com o papel `source_video`. Em `first_frame` e `first_last`, declare as âncoras com o papel correspondente. O validador confere estrutura, vínculos, intervalos e limites selecionados de Flow e Gemini API. Confirme na documentação os limites de Google Cloud e EvoLink.

## Teste manual no agente

1. Peça dois clipes Flow de 6 s com `cenario.png`, `@person_generation` e `@GhostMascot`. Confira reúso de referências, primeiro quadro com olhar e sorriso, iluminação da tela e mascote em movimento acompanhando a ação.
2. Peça interpolação de 14 s para Gemini API com dois quadros. Confira que o agente propõe até 10 s ou oferece outra rota condicional.
3. Peça uma edição localizada na cor de um objeto. Confira existência do vídeo-base e preservação do movimento, da câmera e da luz.
4. Peça 15 s em uma conta Flow sem assinatura. Confira que o agente ajusta para até 10 s ou condiciona a duração a um plano elegível.
