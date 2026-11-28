# Guia de Vídeos Contínuos no Google Flow + Instrução de Memória do Agente

> **Projeto:** `video-pagin-sobre` (`portfoliodanilo.com/sobre` — Single-Take 6 Clipes)  
> **Fontes Oficiais Consultadas (Google Developer Knowledge):**
> - `documents/docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/best-practice`
> - `documents/docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/generate-videos-from-first-and-last-frames`
> - `documents/docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/generate-videos-from-references`
> - `documents/aistudio.google.com/docs/veo`

---

## 1. Ajustes Imediatos no Seu Painel do Google Flow (Baseado no Print)

Antes de gerar os clipes, faça estes **4 ajustes rápidos** em `Configurações do agente` (barra direita):

1. **Ative o Toggle da Memória:** No seu print, o interruptor ao lado do cartão `DIRETRIZES DO PROJETO` está **desativado (cinza à esquerda)**. Clique nele para ativar a Memória em todas as gerações.
2. **Anexe as Referências no Cartão de Memória (`+ Adicionar referência`):** Clique em `+ Adicionar referência` dentro da própria Memória e vincule os 3 ativos-base da sua biblioteca:
   - `Dan Novais` (character sheet)
   - `ghost.png` (referência do Ghost branco com fone magenta `#f501d3` e brilho âmbar)
   - `KF-00.PNG` (frame master do escritório)
3. **Escolha o Modelo de Vídeo por Etapa (`Padrões de vídeo`):**
   - **Prototipagem / Teste de Movimento:** Mantenha **`Omni 1.2 Flash`** (`16:9`, `1 saída`) — rápido e econômico para validar a trajetória de câmera e a física do Ghost entre `KF-0X` e `KF-0Y`.
   - **Render Master Final:** Assim que o movimento de cada clipe estiver aprovado, re-renderize em **Veo 3.1 Quality (`1080p`, `16:9`)** para nitidez máxima de extração de frames WebP.
4. **Confirmar antes de gerar:** Deixe em **`Sempre`** enquanto estiver calibrando a Memória, para revisar o prompt que o agente do Flow montar antes de consumir créditos.

---

## 2. Guia Prático: Como Criar Vídeos Contínuos (Single-Take) no Google Flow

Na arquitetura oficial do Google Flow + Veo 3.1 / Gemini Omni, existem dois mecanismos de continuidade no **Cenas (Scene Builder)**:

| Recurso no Flow | Quando Usar | Usar no `/sobre`? |
| :--- | :--- | :---: |
| **Frames to Video (`Start` + `End Frame`)** | Quando você precisa de controle milimétrico de onde a câmera começa e onde termina (interpolação física entre dois keyframes). | **SIM (Método Principal)** — encadeando `KF-00 → KF-01 → KF-02 → KF-03 → KF-04 → KF-05 → KF-06`. |
| **Extend (`Estender`)** | Continua o movimento temporal a partir dos últimos frames latentes do clipe anterior dentro do **mesmo ambiente**. | **Opcional** — útil apenas se algum clipe precisar de mais 2–3s de respiro antes de chegar ao próximo ponto. |
| **Jump To (`Pular para`)** | Teletransporta o personagem para um **novo cenário/localização** mantendo a identidade visual. | **NÃO usar** — quebra a proposta de *single-take* dentro do mesmo escritório. |

### As 4 Regras de Ouro Oficiais da Google (Para Zero *Morphing* e Zero Cortes)

1. **Prompt for Motion Only (*Regra Oficial de Image-to-Video*):**
   Segundo a documentação oficial (`best-practice`), quando você fornece `Start Frame` e `End Frame` de alta qualidade, **os frames já contêm o personagem, o cenário e a iluminação**. Re-descrever cada objeto da sala dentro do prompt do clipe confunde o modelo e aumenta *morphing*. Deixe as regras fixas na **Memória** e foque o prompt do clipe em 3 vetores:
   - **Camera Motion:** tipo de movimento linear (ex.: *slow axial dolly-in*, *motorized slider truck right*, *gimbal pedestal-up*).
   - **Subject Animation:** o que Danilo e o Ghost fazem durante o trajeto.
   - **Environmental Animation:** reflexos sutis de luz na mesa espelhada e no Bearbrick.
2. **Evite Aspas (`"..."`) nos Prompts de Vídeo:**
   A documentação oficial do Veo/Omni recomenda **evitar aspas** nos prompts de geração de vídeo, pois aspas podem induzir o modelo a gerar fala ou texto sintético flutuante.
3. **Velocidade Linear Constante (Essencial para *Scroll Scrub*):**
   Peça sempre movimentos **constantes e lineares** (*constant linear speed, steady motorized slider/gimbal*), sem aceleração brusca no meio do clipe. Como o usuário controla o tempo pelo scroll, velocidade constante garante fluidez uniforme ao avançar e retroceder.
4. **Emenda Perfeita Pós-Flow (FFmpeg):**
   Ao unir `clip-01.mp4` até `clip-06.mp4`, o último frame de `clip-N` é idêntico ao primeiro frame de `clip-(N+1)`. Remova 1 frame duplicado em cada emenda usando `trim=start_frame=1` (já pronto no [Sobre Video Production Pack.md](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/Sobre%20Video%20Production%20Pack.md)).

---

## 3. Instrução Pronta para Colar em `Memória` no Google Flow

> **Como usar:** Em `Configurações do agente → Memória`, clique em **`+ Adicionar novo`** (ou substitua o conteúdo do cartão atual), cole exatamente o bloco abaixo, **ative o toggle** e clique em **`+ Adicionar referência`** para anexar `Dan Novais`, `ghost.png` e `KF-00.PNG`.

```text
DIRETRIZES DO PROJETO — PORTFÓLIO DANILO NOVAIS (/sobre · SINGLE-TAKE)

1. OBJETIVO & FORMATO
- Projeto: Sequência contínua única (single-take, zero cortes) de 6 clipes encadeados (clip-01 a clip-06) para a página /sobre de portfoliodanilo.com, destinada à conversão em sequência de frames controlada por scroll (scroll scrub bidirecional).
- Formato obrigatório: 16:9 widescreen, vídeo totalmente silencioso (sem áudio, sem fala, sem música, sem efeitos sonoros), sem textos adicionados, sem legendas e sem marcas d'água.
- Ritmo: Movimentos de câmera exclusivamente cinematográficos, suaves e de velocidade linear constante (gimbal, motorized slider, dolly, pedestal, orbital suave). Nunca usar câmera na mão tremida ou whip pan.

2. CONTINUIDADE ESPACIAL (ZERO CORTES)
- Todos os 6 clipes acontecem dentro do mesmo escritório escuro, respeitando rigorosamente o Start Frame (KF-0X) e o End Frame (KF-0Y) anexados em cada geração.
- Nunca gerar cortes (cuts, jump cuts, fade to black, cross-dissolve ou troca de cenário).
- Quando Start Frame e End Frame estiverem anexados, priorizar no prompt de geração apenas o movimento físico de câmera, micro-ações naturais dos personagens e reflexos sutis de luz, preservando 100% da fidelidade dos frames de entrada.

3. PERSONAGEM HUMANO — DANILO NOVAIS (TRAVADO)
- Homem de 44 anos, 1,83m, porte atlético/esguio, cabelo mullet ondulado castanho-escuro texturizado, barba por fazer leve com bigode e cavanhaque, óculos de acetato transparente com hastes azul-royal, tatuagens de geometria sagrada no braço direito e punho/antebraço esquerdo.
- Vestuário fixo em todos os clipes: blazer azul-marinho estruturado, camiseta branca gola careca, corrente prateada fina e relógio metálico no pulso direito.
- Postura: calmo, focado no MacBook prata aberto à sua frente, com micro-movimentos sutis (respiração natural, digitação discreta). Nunca alterar rosto, roupa ou expressão para gestos exagerados.

4. PERSONAGEM GHOST — PERSONIFICAÇÃO DO GHOST DESIGN (TRAVADO)
- Fantasma flutuante de tecido branco tramado translúcido com dobras naturais e barra inferior ondulada.
- Dois olhos ovais pretos verticais foscos.
- Fones de ouvido over-ear pretos com anel LED neon magenta brilhante (#f501d3) na lateral externa.
- Luz âmbar dourada quente emanando por baixo da barra ondulada do tecido, refletindo sutilmente na mesa e objetos próximos.
- PROIBIÇÕES ABSOLUTAS: Nunca mudar a cor do Ghost para laranja translúcido, nunca remover ou alterar os headphones com anel magenta #f501d3, nunca apagar o brilho âmbar inferior.

5. AMBIENTE OFFICE & PALETA GHOST DESIGN SYSTEM (TRAVADOS)
- Paleta oficial: sombras profundas em Void Black (#040013) e Deep Neutral (#0b0d3a); luzes práticas em Electric Blue (#0048ff) e Ghost Cyan (#4fe6ff); acento neon magenta (#f501d3) no fone do Ghost; luz prática âmbar quente na luminária pendente e sob o Ghost.
- Props fixos que devem permanecer fiéis aos keyframes: mesa preta altamente reflexiva, MacBook prata aberto ao centro, painel escuro na parede esquerda com a frase DESIGN, NÃO É SÓ ESTÉTICA. e a lista vertical ESTRATÉGIA / IDEIAS / PESSOAS / TECNOLOGIA / RESULTADOS, palmeira e neon azul à extrema esquerda, câmera analógica vintage sobre livros BRAND e CREATIVE DIRECTION à esquerda da mesa, caneca preta IDEAS PEOPLE IMPACT + smartphone + porta-canetas à direita da mesa, mural com pôster GOOD IDEAS BETTER RESULTS + luminária pendente âmbar + monitor widescreen azul + Bearbrick cromado ao fundo à direita.

6. RESTRIÇÕES NEGATIVAS GLOBAIS (APLICAR EM TODA GERAÇÃO)
Evitar rigorosamente: cuts, jump cut, fade to black, scene change, ghost turning orange, missing headphones, morphing face, shaky handheld camera, fast whip pan, flickering lights, distorted hands, extra text overlays, watermarks, heavy motion blur, generated speech or audio.
```

---

## 4. Prompts "Motion-Only" Otimizados para o Google Flow (Com a Memória Ativa)

Como a **Memória** acima + `Start Frame` + `End Frame` já travam o visual completo, use estes prompts enxutos (**sem aspas** e focados em movimento puro, seguindo a diretriz oficial do Google `best-practice`) ao gerar cada clipe no modo **Frames to Video**:

| Clipe | Start → End | Prompt Motion-Only (Copiar & Colar no Google Flow) |
| :---: | :---: | :--- |
| **`clip-01`** | `KF-00` → `KF-01` | `Silent unbroken single take. Smooth constant-speed gimbal slow axial dolly-in with a gentle 5-degree shift. The man breathes naturally with subtle typing motion and a slight head tilt toward the open laptop. On the left, the floating white woven-fabric Ghost gently bobs in weightless hover with soft cloth ripples, steady neon magenta headphone ring, and warm amber underglow reflecting on the glossy black desk. Constant lighting, crisp focus, no cuts, no audio.` |
| **`clip-02`** | `KF-01` → `KF-02` | `Silent unbroken single take. Continuous motorized slider dolly-in with a gentle rightward framing shift and smooth rack focus toward the Ghost and laptop. The floating white fabric Ghost glides smoothly rightward from the left midground toward the man's shoulder, tilting gently forward to peek at the laptop screen without blocking the dark wall panel behind it. Constant linear speed, crisp reflections, no cuts, no audio.` |
| **`clip-03`** | `KF-02` → `KF-03` | `Silent unbroken single take. Continuous smooth gimbal tilt-down and dolly-in descending from medium eye level down to the left foreground desk surface, shifting into shallow depth of field focused crisply on the vintage black analog camera and stacked books while the man and studio lights melt into smooth bokeh. In sync, the floating white fabric Ghost glides smoothly downward behind the vintage camera, tilting subtly to inspect the lens as its warm amber underglow softly illuminates the camera top. Constant linear velocity, no cuts, no audio.` |
| **`clip-04`** | `KF-03` → `KF-04` | `Silent unbroken single take. Continuous low-angle motorized slider truck-right tracking shot skimming smoothly across the glossy black reflective desk past the open silver laptop, shifting razor-sharp focus onto the matte-black mug, flat smartphone, and brushed metal pen holder on the right. Simultaneously, the floating white fabric Ghost glides fluidly behind the man and laptop from left to right, arriving to hover calmly behind the pen holder with steady magenta headphone ring and warm amber underglow. Constant linear speed, no cuts, no audio.` |
| **`clip-05`** | `KF-04` → `KF-05` | `Silent unbroken single take. Continuous smooth gimbal pedestal-up and gentle diagonal dolly-in rising past the foreground desk tools toward the rear workstation, with progressive rack focus onto the Ghost, the glowing blue widescreen monitor, and the chrome figurine below catching subtle amber and blue reflections. Simultaneously, the floating white fabric Ghost rises gracefully into center-left midground and turns gently toward the glowing blue monitor in calm observation. Constant linear motion, no cuts, no audio.` |
| **`clip-06`** | `KF-05` → `KF-06` | `Silent unbroken single take. Continuous smooth gimbal diagonal pull-back with a gentle centering orbit widening from the rear blue monitor to reveal the entire dark office workstation and the man seated calmly at the center laptop. Simultaneously, the floating white fabric Ghost glides gracefully back into a calm weightless hover on the right midground beside the man, stabilizing with soft cloth motion and steady desk reflections. Constant linear speed, no cuts, no audio.` |
