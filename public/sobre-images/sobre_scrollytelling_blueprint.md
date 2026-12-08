# Planejamento Editorial & Roteiro Técnico Single-Take — `/sobre` (Hero + About / Origem + Personagem Ghost)

> **Projeto:** Portfólio Danilo Novais (`portfoliodanilo.com` / `GHOST-PORTFOLIO-2.0`)  
> **Escopo:** Seção `Hero` + Seção `About / Origem` da rota `/sobre`  
> **Pasta de Produção:** [`public/sobre-images/`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images) (`clip-01` a `clip-06` + `REFS/ghost.png`)  
> **Frame Inicial Real Calibrado:** [`public/sobre-images/clip-01/KF-02.PNG`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/clip-01/KF-02.PNG)  
> **Referência do Ghost:** [`public/sobre-images/REFS/ghost.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/REFS/ghost.png)  
> **Sistema Visual:** Ghost Design System 2.0 (`#040013` Void Black · `#0b0d3a` Deep Neutral · `#0048ff` Brand Blue · `#4fe6ff` Ghost Cyan · `#fcffff` Soft White · acento magenta `#f501d3` no headphone do Ghost · brilho âmbar quente na barra do tecido e na luminária pendente · `Manrope` + `PPSupplyMono`)  
> **Mecânica de Scroll:** Vídeo contínuo único (*single-take* / zero cortes) convertido em sequência de frames controlada por *scroll scrub* bidirecional (mouse wheel no desktop e touch scroll no mobile).  
> **Status:** Calibrado com o frame real do escritório e com o arco completo do personagem Ghost (nenhum arquivo de código foi alterado).

![Referência Oficial do Personagem Ghost (Ghost Design)](/Users/danilonovais/.gemini/antigravity/brain/c4041f34-c6d4-44b8-9f39-2368a631a92c/.user_uploaded/media_1795817982926_bd2fbb58.jpg)

---

## Comportamento no site

- Em `no-preference`, a abertura permanece fixa durante a leitura dos seis momentos. A posição da rolagem seleciona o trecho do filme nos dois sentidos. Os MP4 desktop e mobile e o pôster são servidos de `99-archive/`. Quando o filme falha, a narrativa continua disponível sobre o fundo estático.
- Em `reduce`, os mesmos seis momentos ficam em sequência no fluxo da página. A origem continua acessível em `#about-origin` e o CTA aponta para `#o-que-eu-faco`. O filme começa após a ação no controle de reprodução, com o pôster visível até então. Redimensionar a página durante uma reprodução preserva o vídeo aberto e o foco.
- A troca de preferência em uma página aberta realinha a posição da leitura. A edição dos textos dos dois modos segue o mesmo registro em `src/components/sobre/sobreScrollytellingData.ts`.

### 1. Diagnóstico & Auditoria do Conteúdo Atual

A auditoria cruzou **100% do conteúdo ao vivo em produção** (`https://portfoliodanilo.com/sobre`) com os arquivos locais do repositório (`SobrePageClient.tsx`, `profile.ts`, `i18n.ts`, `hero-manifesto.md`, `origem-criativa.md`) e com os assets reais adicionados em [`public/sobre-images/`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images).

#### 1.1 Inventário do Conteúdo Atual (`Hero` + `About / Origem`)

| Seção | Produção Atual (`portfoliodanilo.com/sobre`) | Repositório Local (`GHOST-PORTFOLIO-2.0`) | Mídia & Visual Existente |
| :--- | :--- | :--- | :--- |
| **Hero** | **H1:** *"Sou Danilo Novais. Você não vê tudo o que eu faço. Mas sente quando funciona."*<br>**Subtítulo:** *"Crio designs que observam, entendem e guiam experiências com intenção, estratégia e tecnologia, na medida exata."*<br>**Tag:** `Diretor de Criação · 12+ anos · Liderança criativa, branding & IA`<br>**CTA:** `ver como trabalho ↓` | **Eyebrow:** `[PERFIL EDITORIAL & TRAJETÓRIA]`<br>**H1:** *"Sou Danilo Novais."* + *"Você não vê tudo o que eu faço. Mas sente quando funciona."*<br>**Lead:** *"Hoje sou Diretor de Criação, com mais de 12 anos de estrada construindo marcas, campanhas e experiências onde estratégia, direção de arte e tecnologia caminham juntas."*<br>**3 Badges:** `12+ anos`, `+14 marcas`, `360° & IA` | Vídeo R2 antigo (`about.hero.desktop_video.mp4` / `mobile_video.mp4`) com moletom com capuz e fantasma; agora evoluído para o novo cenário editorial cinematográfico em [`KF-02.PNG`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/clip-01/KF-02.PNG) + [`ghost.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/REFS/ghost.png). |
| **About / Origem** | **Eyebrow:** `ORIGEM`<br>**H2:** *"ORIGEM — Da intuição ao método."*<br>**Lead:** *"Como a sensibilidade do olhar, a experimentação visual e o rigor técnico consolidaram uma trajetória orientada à essência, forma e impacto."*<br>**4 Capítulos (Reel A 01–04):**<br>1. `O QUE PERMANECE` — *"Antes da técnica, o olhar. Filtrar ruído, reconhecer substância."*<br>2. `DO TRAÇO À INTENÇÃO` — *"Rabiscos viram direção. Instinto lapidado em rigor composicional."*<br>3. `A DESCOBERTA DO INVISÍVEL` — *"Design não enfeita — conduz. Invisível na tipografia, ritmo, espaço."*<br>4. `EXPANSÃO COM PROPÓSITO` — *"Comunicação, design, IA convergem. Tech amplifica método, não substitui visão."*<br>**Fechamento:** *"Do método à realização. O que nasceu da intuição estrutura hoje marcas, experiências digitais e plataformas completas."* | **Eyebrow:** `[DE ONDE VIM • NARRATIVA PESSOAL]`<br>**H2:** *"Antes do cargo, a obsessão pelo que permanece."*<br>**4 Capítulos expandidos (`EDITORIAL_ORIGIN_CHAPTERS`)** com fatos verificados: `12+ anos de estrada`, agências e varejo, grandes marcas (`Mercado Pago`, `Nestlé`, `Swift`, `Unilever`, `Ambev`, `Animale`), filosofia Ghost e convergência entre branding, campanhas, motion, IA generativa e Creative Technology. | 4 composições estáticas em R2 (`cena-01.webp` a `cena-04.webp`, 2500×1406) com *mask reveal* / paralaxe e um SVG flutuante de ponte no repo local. |

#### 1.2 Mapeamento Real do Escritório (`KF-02.PNG`) & Papel do Ghost
A inspeção direta de [`public/sobre-images/clip-01/KF-02.PNG`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/clip-01/KF-02.PNG) revela um cenário perfeitamente estruturado em zonas narrativas naturais:
- **Centro:** Danilo Novais (blazer azul-marinho, camiseta branca, óculos refletindo a tela) concentrado diante do **MacBook prata aberto** sobre mesa preta espelhada.
- **Esquerda (Meio):** **Personagem Ghost** (tecido branco texturizado translúcido, dois olhos ovais pretos, headphone preto com **anel neon magenta `#f501d3`** e **brilho âmbar quente emanando por baixo do tecido**) flutuando entre a palmeira/neon azul e a parede escura.
- **Fundo Esquerdo:** Painel arquitetural com a tipografia **`DESIGN, NÃO É SÓ ESTÉTICA.`** + lista **`ESTRATÉGIA · IDEIAS · PESSOAS · TECNOLOGIA · RESULTADOS`**.
- **Primeiro Plano Esquerdo (Mesa):** **Câmera fotográfica analógica vintage** apoiada sobre os livros **`BRAND`** e **`CREATIVE DIRECTION`**.
- **Primeiro Plano Direito (Mesa):** **Caneca preta `IDEAS / PEOPLE / IMPACT`**, smartphone/bloco e **porta-canetas preto** com canetas/marcadores.
- **Fundo Direito:** **Mural criativo de referências** com o pôster **`GOOD IDEAS BETTER RESULTS`**, **luminária pendente preta** (luz âmbar quente), **monitor widescreen traseiro** com arte digital linear em azul-ciano e **estatueta cromada Bearbrick** refletindo o LED azul da bancada.

#### 1.3 Pontos de Poluição Visual/Textual & Oportunidades de Coesão
1. **Excesso de HUD técnico em produção:** Na seção `ORIGEM` atual, cada capítulo carrega 9 metadados simultâneos (`REEL // A`, `CINEMASCOPE 2.39:1`, `35MM T1.5 · RAW`, `TC`, `AUTORIA`, `DISCIPLINA`, `PRINCÍPIO CENTRAL`, `Trajetória Completa →` repetido 4×), gerando ruído visual.
2. **Desconexão entre `Hero` e `Origem`:** Em produção, a Hero termina e corta abruptamente para 4 imagens desconectadas (`cena-01` a `cena-04`), e o CTA `ver como trabalho ↓` pula `ORIGEM`.
3. **O Ghost como Fio Condutor Vivo:** Em vez de um SVG estático flutuando sobre a página, o **Ghost real em 3D/CGI dentro do escritório** passa a atuar como **personificação física do Ghost Design** — guiando o olhar do visitante pelos objetos reais da mesa e do estúdio do `0%` ao `100%` sem nenhum corte.

---

### 2. Arquitetura do Novo Storytelling (Arco Narrativo de 6 Momentos + Arco do Ghost)

`Hero` e `About / Origem` fundem-se em um **único arco contínuo (`0%` a `100%`)** onde a câmera e o **Ghost** trabalham em coreografia paralela dentro do mesmo escritório:

```mermaid
flowchart LR
    M1["01 · PRESENÇA<br/>0%–16% (Hero)<br/>Danilo + Ghost à Esq."] --> M2["02 · MANIFESTO<br/>16%–33% (Hero)<br/>Parede 'Design não é só estética'<br/>Ghost espia o MacBook"]
    M2 --> M3["03 · O OLHAR<br/>33%–50% (Origem)<br/>Câmera Vintage + Livros<br/>Ghost desce até a lente"]
    M3 --> M4["04 · DO TRAÇO À DIREÇÃO<br/>50%–67% (Origem)<br/>Caneca + Porta-canetas<br/>Ghost desliza pela mesa"]
    M4 --> M5["05 · O INVISÍVEL<br/>67%–84% (Origem)<br/>Mural 'Good Ideas' + Monitor<br/>Ghost orquestra o mural"]
    M5 --> M6["06 · EXPANSÃO<br/>84%–100% (Origem → Ponte)<br/>Pull-Back Escritório Completo<br/>Ghost retorna ao lado de Danilo"]
```

#### Papel Simbólico do Ghost na Curva Dramática
| Fase | Momentos | Progresso | O que o Texto Comunica | O que o Ghost (Ghost Design) Faz em Cena |
| :--- | :---: | :---: | :--- | :--- |
| **Ato I — Abertura (`Hero`)** | **01 e 02** | `0% – 33%` | Identidade executiva (`12+ anos`) + Manifesto Ghost (*"você não vê, mas sente"*). | **Presença & Cumplicidade:** Paira ao lado de Danilo e desliza suavemente para espiar o MacBook por cima do ombro, enquanto a parede revela `DESIGN, NÃO É SÓ ESTÉTICA.`. |
| **Ato II — Imersão (`Origem`)** | **03 e 04** | `33% – 67%` | O olhar antes da técnica + do rabisco no papel à direção de grandes marcas. | **Guia Tátil do Processo:** Desce até a câmera vintage e os livros `BRAND / CREATIVE DIRECTION` (o olhar) e acompanha o *travelling* lateral pela mesa até a caneca `IDEAS PEOPLE IMPACT` e o porta-canetas (o método). |
| **Ato III — Síntese (`Origem → Ponte`)** | **05 e 06** | `67% – 100%` | A arquitetura invisível do design + convergência entre estratégia, direção e IA. | **Curador & Co-piloto:** Sobe até o mural `GOOD IDEAS BETTER RESULTS` e o monitor traseiro (orquestrando o invisível) e retorna em arco suave para o lado de Danilo no plano amplo final. |

---

### 3. Textos Otimizados por Momento (Copy Final para Tela)

> **Diretriz Editorial:** Copy cirúrgico, zero clichês, zero redundâncias e **100% rastreável** aos fatos verificados em `portfoliodanilo.com/sobre` e `src/lib/data/profile.ts`.

#### Momento 01 — Presença
- **Faixa de Scroll (%):** `0% – 16%`
- **Seção correspondente:** `Hero` (`clip-01`)
- **Eyebrow / Tag (`PPSupplyMono`):** `01 // DIRETOR DE CRIAÇÃO · 12+ ANOS`
- **Headline / Bloco Principal (`Manrope`):** Sou **Danilo Novais**.
- **Microcopy / Apoio:** Liderança criativa em branding, campanhas, motion e inteligência artificial.

#### Momento 02 — Manifesto Ghost
- **Faixa de Scroll (%):** `16% – 33%`
- **Seção correspondente:** `Hero` (`clip-02`)
- **Eyebrow / Tag (`PPSupplyMono`):** `02 // FILOSOFIA GHOST`
- **Headline / Bloco Principal (`Manrope`):** Você **não vê tudo** o que eu faço. Mas sente quando **funciona**.
- **Microcopy / Apoio:** Crio sistemas e experiências que observam, entendem e guiam com intenção — na medida exata.

#### Momento 03 — O Olhar Antes da Técnica
- **Faixa de Scroll (%):** `33% – 50%`
- **Seção correspondente:** `About / Origem` (`clip-03`)
- **Eyebrow / Tag (`PPSupplyMono`):** `03 // ORIGEM · O QUE PERMANECE`
- **Headline / Bloco Principal (`Manrope`):** Antes da técnica, o olhar.
- **Microcopy / Apoio:** Mais de 12 anos filtrando o ruído para reconhecer o que realmente fica na memória.

#### Momento 04 — Do Traço à Direção
- **Faixa de Scroll (%):** `50% – 67%`
- **Seção correspondente:** `About / Origem` (`clip-04`)
- **Eyebrow / Tag (`PPSupplyMono`):** `04 // ORIGEM · DO INSTINTO AO MÉTODO`
- **Headline / Bloco Principal (`Manrope`):** Do rabisco no papel à direção de grandes marcas.
- **Microcopy / Apoio:** Agências, varejo e +14 líderes como Nestlé, Swift, Ambev, Unilever e Mercado Pago — protegendo a intenção do rascunho à entrega.

#### Momento 05 — A Descoberta do Invisível
- **Faixa de Scroll (%):** `67% – 84%`
- **Seção correspondente:** `About / Origem` (`clip-05`)
- **Eyebrow / Tag (`PPSupplyMono`):** `05 // ORIGEM · ARQUITETURA SILENCIOSA`
- **Headline / Bloco Principal (`Manrope`):** Design não enfeita. **Conduz.**
- **Microcopy / Apoio:** Vive no peso de uma tipografia, no ritmo de um corte e no silêncio do espaço negativo.

#### Momento 06 — Expansão com Propósito
- **Faixa de Scroll (%):** `84% – 100%`
- **Seção correspondente:** `About / Origem` — Ponte para `O que eu faço` (`clip-06`)
- **Eyebrow / Tag (`PPSupplyMono`):** `06 // PRESENTE · ESTRATÉGIA & IA`
- **Headline / Bloco Principal (`Manrope`):** Tecnologia amplifica método. Nunca substitui visão.
- **Microcopy / Apoio:** Estratégia, direção de arte e IA generativa em convergência para construir marcas e experiências que permanecem.

---

### 4. Roteiro Técnico de Câmera, Cenário, Foco & Personagem Ghost (Single-Take Sem Cortes)

> **Regra Absoluta de Continuidade:** Nenhum corte (`cut`), `jump cut`, `fade to black` ou troca de cenário. A câmera e o **Ghost** mantêm continuidade espacial física 100% reversível dentro do escritório de [`KF-02.PNG`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/clip-01/KF-02.PNG).
> **Assinatura de Luz do Ghost:** Tecido branco texturizado refletindo o azul `#0048ff` / `#4fe6ff` do ambiente, **anel neon magenta `#f501d3`** sempre nítido na concha do headphone e **brilho âmbar quente** emanando sutilmente da barra inferior do tecido — projetando reflexos reais na mesa preta espelhada e nos objetos próximos.

#### Momento 01 (`0% – 16%` · `clip-01`) — Abertura no Escritório
- **Continuidade & Movimento de Câmera:** Parte exatamente do enquadramento master de [`KF-02.PNG`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/clip-01/KF-02.PNG) (plano médio frontal 16:9, lente `35mm T2.0`). Aplica um *slow axial dolly-in* suave (~6–8% de aproximação) mantendo Danilo e o Ghost perfeitamente equilibrados no quadro.
- **Objeto / Elemento em Foco no Escritório:** Danilo Novais concentrado no MacBook prata aberto ao centro + mesa espelhada em primeiro plano + atmosfera neon azul/âmbar do estúdio.
- **Onde está o Ghost & O que está fazendo:** Flutuando no **terço esquerdo** (altura do rosto/ombro de Danilo, entre a palmeira e o painel `DESIGN, NÃO É SÓ ESTÉTICA.`). Paira em leve respiração vertical (*idle hover*), com o tecido ondulando suavemente, o anel magenta `#f501d3` do headphone aceso e o brilho âmbar refletido sobre os livros `BRAND / CREATIVE DIRECTION` abaixo. Seus olhos observam calmamente Danilo trabalhando.
- **Conexão Visual com o Conteúdo Existente:** Eleva a abertura original (`about.hero.desktop_video.mp4` + fantasma com fones) para direção fotográfica editorial executiva (Block C2), sem moletom casual e sem perda da identidade lúdico-sofisticada do Ghost.
- **Zona de Entrada do Texto (Safe Area):**
  - **Desktop (`.std-grid` 12 cols):** Terço inferior-direito ou faixa inferior-esquerda controlada (`bottom 10%`, cols `1–5` com *scrim* suave `#040013`) sem cobrir o rosto de Danilo, o MacBook nem o Ghost.
  - **Mobile (4 cols):** Terço inferior (`bottom 10%`) ancorado em `#040013` abaixo da linha da mesa, preservando Danilo e o Ghost visíveis nos 60% superiores.

#### Momento 02 (`16% – 33%` · `clip-02`) — Órbita para o Painel Manifesto & Tela
- **Continuidade & Movimento de Câmera:** Sem corte, a partir do final do *dolly-in* do Momento 01, a câmera realiza um *smooth lateral orbit + pan para a esquerda* (~28°–35°), aproximando-se ligeiramente do lado esquerdo de Danilo e trazendo para foco nítido o painel da parede **`DESIGN, NÃO É SÓ ESTÉTICA.`** com a lista `ESTRATÉGIA / IDEIAS / PESSOAS / TECNOLOGIA / RESULTADOS`, enquanto um *rack focus* conecta o brilho do MacBook à parede.
- **Objeto / Elemento em Foco no Escritório:** Painel tipográfico escuro da parede esquerda iluminado em azul-ciano + borda luminosa do MacBook refletindo no rosto de Danilo à direita.
- **Onde está o Ghost & O que está fazendo:** Acompanhando o *orbit*, o Ghost **desliza suavemente pelo ar da esquerda para o centro-esquerda**, inclinando-se sutilmente por cima do ombro direito do MacBook (sem obstruir a tipografia da parede) para **espiar a tela junto com Danilo** — como o "olhar invisível" que co-cria nos bastidores.
- **Conexão Visual com o Conteúdo Existente:** Materializa a frase *"Você não vê tudo o que eu faço. Mas sente quando funciona"* usando a própria parede real do cenário (`DESIGN, NÃO É SÓ ESTÉTICA.`) como reforço visual orgânico.
- **Zona de Entrada do Texto (Safe Area):**
  - **Desktop:** Cols `7–12` (terço direito superior/médio, sobre a área mais escura à direita de Danilo), deixando o painel da parede e o Ghost 100% desobstruídos à esquerda.
  - **Mobile:** Terço inferior (`bottom 10%`) com *scrim* escuro suave.

#### Momento 03 (`33% – 50%` · `clip-03`) — Descida ao Olhar (Câmera Vintage & Livros)
- **Continuidade & Movimento de Câmera:** Do painel esquerdo do Momento 02, a câmera executa um *continuous tilt-down + slow dolly-in* descendo em arco suave diretamente para o **primeiro plano esquerdo da mesa preta brilhante**. A profundidade de campo estreita (`50mm T1.5`), deixando Danilo em *bokeh* suave ao fundo e cravando foco cirúrgico na **câmera fotográfica analógica vintage** apoiada sobre os livros **`BRAND`** e **`CREATIVE DIRECTION`**.
- **Objeto / Elemento em Foco no Escritório:** Câmera analógica preta + lombadas `BRAND` e `CREATIVE DIRECTION` refletidas com nitidez na superfície escura da mesa sob luz azul `#0048ff`.
- **Onde está o Ghost & O que está fazendo:** O Ghost **desce flutuando do nível do ombro até rente à mesa no plano médio-esquerdo**, logo atrás e levemente acima da câmera analógica vintage. Inclina a cabeça para **inspecionar a lente da câmera e os livros**, banhando o topo da câmera e a lombada `BRAND` com seu brilho âmbar quente inferior e o reflexo magenta `#f501d3` do fone.
- **Conexão Visual com o Conteúdo Existente:** Absorve conceitualmente `cena-01.webp` (*"O olhar humano e a essência que resiste ao tempo"*) — a câmera analógica + livros de Branding e Direção Criativa traduzem literalmente *"Antes da técnica, o olhar"*.
- **Zona de Entrada do Texto (Safe Area):**
  - **Desktop:** Cols `7–12` (quadrante superior-direito, sobre o fundo escuro desfocado), mantendo a câmera vintage, os livros e o Ghost limpos no quadrante inferior-esquerdo.
  - **Mobile:** Terço superior (`top 12%`), deixando a câmera, os livros e o Ghost em destaque nos 55% inferiores.

#### Momento 04 (`50% – 67%` · `clip-04`) — Travessia da Mesa (Traço → Direção)
- **Continuidade & Movimento de Câmera:** Mantendo a câmera baixa rente à mesa espelhada do Momento 03, executa um *low-angle lateral tracking shot (truck right)* contínuo da esquerda para a direita. A câmera desliza suavemente pela frente do MacBook prata aberto (mostrando as mãos de Danilo trabalhando e o reflexo frio na mesa) até enquadrar o **primeiro plano direito**: a **caneca preta `IDEAS / PEOPLE / IMPACT`**, o smartphone/bloco e o **porta-canetas preto** com canetas e marcadores.
- **Objeto / Elemento em Foco no Escritório:** Caneca `IDEAS PEOPLE IMPACT`, porta-canetas com ferramentas de traço/esboço e bloco/smartphone sob luz mista âmbar + azul elétrico.
- **Onde está o Ghost & O que está fazendo:** O Ghost **acompanha o *truck right* deslizando fluidamente pelo ar em paralelo ao movimento da câmera**, atravessando por trás do MacBook e de Danilo até parar pairando logo acima e atrás do **porta-canetas e da caneca `IDEAS PEOPLE IMPACT`** — inclinando-se suavemente sobre as canetas como o impulso invisível que transforma rabisco em direção coletiva.
- **Conexão Visual com o Conteúdo Existente:** Absorve conceitualmente `cena-02.webp` (*"Da experimentação no papel à construção da direção visual"*) e ancora visualmente o salto do traço (canetas) para liderança de pessoas e marcas (`IDEAS / PEOPLE / IMPACT`).
- **Zona de Entrada do Texto (Safe Area):**
  - **Desktop:** Cols `1–5` (terço esquerdo), ocupando o *negative space* escuro deixado atrás do movimento para a direita.
  - **Mobile:** Terço superior (`top 12%`) com *scrim* leve, preservando a caneca, o porta-canetas e o Ghost na metade inferior.

#### Momento 05 (`67% – 84%` · `clip-05`) — Ascensão ao Sistema Invisível (Mural & Monitor Traseiro)
- **Continuidade & Movimento de Câmera:** Do primeiro plano direito do Momento 04, a câmera sobe em um *continuous pedestal-up + gentle push-in*, executando *rack focus* progressivo do porta-canetas (que sai por baixo em *bokeh*) para a **parede de referências e a estação traseira à direita**: o mural fotográfico com o pôster **`GOOD IDEAS BETTER RESULTS`**, a **luminária pendente** de luz âmbar, a **estatueta cromada Bearbrick** e o **monitor widescreen traseiro** com a arte digital azul-ciano.
- **Objeto / Elemento em Foco no Escritório:** Mural criativo `GOOD IDEAS BETTER RESULTS` + monitor widescreen traseiro iluminado pela faixa LED azul `#0048ff` + reflexos cromados na estatueta.
- **Onde está o Ghost & O que está fazendo:** O Ghost **sobe em voo diagonal suave acompanhando o *pedestal-up***, flutuando até o espaço entre a luminária pendente e o monitor widescreen traseiro. Gira levemente o corpo de frente para o mural e o monitor como um **curador silencioso orquestrando o ritmo visual**, enquanto seu anel magenta `#f501d3` reflete na superfície cromada do Bearbrick abaixo.
- **Conexão Visual com o Conteúdo Existente:** Absorve conceitualmente `cena-03.webp` (*"A estrutura que transforma sem fazer alarde"*) — o mural de referências, o brilho limpo do monitor e o silêncio do Ghost traduzem o design que conduz sem gritar.
- **Zona de Entrada do Texto (Safe Area):**
  - **Desktop:** Cols `1–6` (metade esquerda, sobre a silhueta desfocada de Danilo e o fundo escuro), preservando todo o mural, o monitor e o Ghost nítidos à direita.
  - **Mobile:** Terço inferior (`bottom 10%`) com gradiente `#040013` suave.

#### Momento 06 (`84% – 100%` · `clip-06`) — Pull-Back Revelador (Convergência Total)
- **Continuidade & Movimento de Câmera:** A partir do monitor traseiro e do mural do Momento 05, a câmera executa um *continuous diagonal pull-back + gentle orbit back to center*, recuando suavemente até restabelecer o **plano amplo arquitetural do escritório inteiro** — fechando o ciclo espacial sem nenhum corte. Todos os elementos visitados (parede manifesto, câmera vintage + livros, Danilo no MacBook, caneca + porta-canetas, mural + monitor traseiro de IA/motion) agora convivem em equilíbrio completo.
- **Objeto / Elemento em Foco no Escritório:** O ecossistema completo do escritório em plano aberto controlado — Danilo no centro em comando sereno do MacBook, cercado por repertório analógico e telas digitais de tecnologia/IA.
- **Onde está o Ghost & O que está fazendo:** Enquanto a câmera recua em *pull-back*, o Ghost **descreve um arco amplo e gracioso pelo ar a partir do monitor traseiro, retornando suavemente para flutuar ao lado esquerdo de Danilo** (ligeiramente mais próximo dele do que no frame inicial, em gesto de unidade e sintonia). Seu brilho âmbar inferior e o anel magenta `#f501d3` estabilizam em *idle hover* sereno, fechando o arco e preparando a transição natural para a seção seguinte (`O Que Eu Faço`).
- **Conexão Visual com o Conteúdo Existente:** Absorve conceitualmente `cena-04.webp` (*"Integração entre estratégia, tecnologia e visão autoral"*) e entrega o visitante no estado emocional exato para explorar os 7 pilares em `#o-que-eu-faco`.
- **Zona de Entrada do Texto (Safe Area):**
  - **Desktop:** Faixa inferior central/esquerda (`cols 1–6`, `bottom 8%`) com *scrim* `#040013` sutil e micro-CTA (`Explorar áreas de atuação ↓`), mantendo Danilo, MacBook e Ghost 100% limpos acima.
  - **Mobile:** Terço inferior (`bottom 8%`), com a cena integrada completa visível nos 55% superiores.

---

### Tabela-Resumo de Continuidade (Câmera + Objetos Reais + Arco do Ghost)

| Momento | Pasta / Clipe | Scroll | Movimento de Câmera (Zero Cortes) | Foco Físico Real (`KF-02.PNG`) | Onde está o Ghost & Ação | Safe Area (Desktop) |
| :---: | :---: | :---: | :--- | :--- | :--- | :--- |
| **01** | `clip-01` | `0%–16%` | Frame master + *slow axial dolly-in* (`35mm`) | Danilo no MacBook prata + estúdio completo | **Terço esquerdo:** paira em *idle hover* observando Danilo | Inf. Esq. (`Cols 1–5`) |
| **02** | `clip-02` | `16%–33%` | *Lateral orbit + pan* à esquerda + *rack focus* | Parede `DESIGN, NÃO É SÓ ESTÉTICA.` + tela | **Centro-esquerda:** desliza e espia o MacBook por cima do ombro | Direita (`Cols 7–12`) |
| **03** | `clip-03` | `33%–50%` | *Tilt-down* + *dolly-in* (`50mm T1.5`) | Câmera analógica vintage + livros `BRAND / CREATIVE DIRECTION` | **Primeiro plano esq.:** desce rente à lente e ilumina os livros | Sup. Dir. (`Cols 7–12`) |
| **04** | `clip-04` | `50%–67%` | *Low-angle truck right* pela mesa espelhada | Caneca `IDEAS PEOPLE IMPACT` + porta-canetas + bloco | **Travessia central → dir.:** desliza em paralelo e paira sobre as canetas | Esquerda (`Cols 1–5`) |
| **05** | `clip-05` | `67%–84%` | *Pedestal-up* + *push-in* + *rack focus* | Mural `GOOD IDEAS BETTER RESULTS` + luminária + monitor traseiro | **Fundo direito:** sobe e orquestra mural/monitor (reflexo no Bearbrick) | Esquerda (`Cols 1–6`) |
| **06** | `clip-06` | `84%–100%` | *Pull-back* diagonal + *orbit* de retorno ao centro | Escritório completo (Danilo + telas + mesa) | **Retorno ao lado de Danilo:** arco aéreo amplo fechando em sintonia | Inf. Esq. (`Cols 1–6`) |

