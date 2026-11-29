---
name: build-real-3d-websites
description: >
  Free prompt pack for Claude Fable 5.2 + Higgsfield. Seven copy-paste
  prompts for real 3D websites built in live three.js code (not video):
  a playable console (BLIP), a four-ink tea scroll story (SUNBIRD), an
  island drawn from a seed (NORTHING), plus four commercial builds —
  a real-time watch (TEMPO), a 3D dollhouse listing (HALDEN), a
  build-then-bake pizzeria (EMBER) and a walkable portfolio (SAM REYES).
  Includes design-board-first workflow, Higgsfield MCP usage, credit
  costs and five post-build power-ups.
version: 1.0.0
author: Zubair Trabzada · AI Workshop
language: en
tags:
  - three.js
  - 3d
  - webgl
  - higgsfield
  - claude-code
  - fable-5.2
  - product-launch
  - interactive
tools_required:
  - claude-code
  - claude-fable-5.2
  - higgsfield-mcp
  - google-chrome
ports:
  blip: 8111
  sunbird: 8112
  northing: 8113
  tempo: 8114
  halden: 8115
  ember: 8116
  sam-reyes: 8117
credits:
  blip: ~206
  sunbird: ~69
  northing: ~86
  total_part_one: 368.5
------

# Build Real 3D Websites with Fable 5.2

**Free prompt pack · Claude Fable 5.2 + Higgsfield**

Seven copy-paste prompts for websites that are **live code, not video**.

- **Part One** rebuilds the three sites from the video: a game console you can
  spin, pull apart and actually play; a tea story printed in four inks; and an
  island drawn from a single number that turns from dawn to night as you scroll.
- **Part Two** gives you four more for real businesses.
- Plus what Fable 5.2 is actually good at, and what every build cost.

---

## How to use this pack

**What you need:**

- Claude Code on a **paid Claude plan** with **Claude Fable 5.2**.
- A **Higgsfield account** connected to Claude Code as an **MCP server**, with
  credits. Each build here cost between about **70 and 210 credits** (real numbers
  on the cost table below).
- **Google Chrome** to test.

That is all: every site is plain files that Claude serves from your own machine.

**Set up in one line.** Make an empty folder, start Claude Code inside it, pick
Fable 5.2 with `/model`, check the Higgsfield tools are connected, and paste a
prompt.

1. **One prompt, one session, one site.**
   Every prompt is a complete brief: the design board, the 3D build, the
   Higgsfield media and the check at the end. Start a **fresh Claude Code session
   for each site** so nothing from one build leaks into the next.

2. **Run it on high effort and let it finish.**
   Fable 5.2 is more likely to stop early on lower effort settings. A build takes
   **40 to 50 minutes**. Interrupting halfway is the most common way to get a
   worse result.

3. **The design board comes first, every time.**
   Each prompt starts by generating **one picture of the finished site** with
   Higgsfield, then builds to match it. Without a visual target the design comes
   out generic. With one, it comes out looking like the board.

4. **Check the price before you spend.**
   Higgsfield quotes any generation before it runs. The prompts tell Claude to
   check the cost of every film and 3D model first, and give it a credit budget.

5. **Then open it and click everything yourself.**
   Automated screenshots miss things a real browser shows, like a tab that loads
   in the background or a window that is squarer than expected. After the first
   pass, describe **what feels wrong** ("the text covers the console", "the night
   is too dark") rather than prescribing the fix.

---

## What Fable 5.2 is actually good at

I researched this before building anything, because the honest answer shaped
every prompt in this pack. On launch day no design leaderboard had ranked
Fable 5.2 yet, and Anthropic itself makes no claim that it is the best web
designer. Here is what the evidence does say.

1. **Real 3D, simulation and animation in code.**
   This is where Anthropic points: interactive 3D worlds, simulations and
   animations built in code, and rebuilding an experience from a visual
   reference. So **every site here is live three.js, not a video pretending to
   be 3D.**

2. **Great design is possible, but it is not the default.**
   Early reviewers found it can produce excellent design **when you show it what
   you like**, and generic or overbuilt design when you do not. That is why every
   prompt starts with a Higgsfield design board.

3. **It keeps going on long, messy builds.**
   Its biggest jumps are on long agentic work. A 3D site with a game, a shader
   and generated media is exactly that kind of job: **one agent owning the whole
   build works best.**

4. **It reads images well, so let it check its own work.**
   Its chart-reading score jumped from 44.8 to 73.4 over Fable 5.1. Every prompt
   ends with screenshots it has to look at and fix, which is where most of the
   polish came from.

5. **Higgsfield does what code cannot.**
   Illustration, photography, film, sound and the occasional 3D model. **Fable
   writes everything that moves.** The split is the whole recipe.

> **Why real 3D?** Almost every "Fable plus Higgsfield" tutorial builds the same
> thing: a video sliced into frames and scrubbed by scroll. It looks 3D but you
> cannot touch it. A model you can spin, pull apart, recolour and play is
> something a video cannot do, and it is what most of this year's award-winning
> sites are built on.

---

## What I used and what it cost

Every Higgsfield price below is what I was charged in **November 2026**. The
three sites in Part One cost **368.5 credits in total**, including the design
boards.

### Tools

| Tool | Cost | What it did |
|---|---|---|
| GPT Image 2.6 · 2K high | 2.75 cr | The design boards, the campaign photos and the voyage cards. Use a render of your 3D model as the reference and the product matches exactly. |
| GPT Image 2.6 · 4K high | 4.25 cr | The SUNBIRD illustrations. Generate every moving piece on a transparent background so the code can animate it. |
| Kling 4.0 · 10 s 1080p | 32.5 cr | The BLIP launch film, made from a still of the real model. My pick for product films. |
| Seedance 2.5 · 10 s 1080p | 160 cr | I rendered the same film here too. It drifted the text on the console's screen, so I kept Kling at a fifth of the price. |
| Image to 3D · textured | 30 cr | The NORTHING boat: one clean render on white becomes a real 3D model. Good for stylised props; keep a code-built fallback. |
| Music and sound | 5 to 9 cr | A 60-second music bed and a sea loop. Always behind a sound button that starts off. |

### Sites

| Site | Credits | Build time |
|---|---|---|
| **BLIP** | ~206 | ~43 minutes (160 of the credits were the Seedance test) |
| **SUNBIRD** | ~69 | ~38 minutes |
| **NORTHING** | ~86 | ~51 minutes |

> **What is not Higgsfield.** The 3D models of the console and the island, the
> playable game, the ink-printing shader, the pour, the day-to-night sky and the
> island generator are **all code that Fable 5.2 wrote**. Fable 5.2 itself runs
> on your Claude plan, or **$8 per million input tokens and $40 per million output
> tokens** on the API.

---

# Part One: the three from the video

Three complete sites, each built in its own Claude Code session from one prompt.
Every one has a moment you can touch: a console you play, a teapot you pour, an
island you redraw with one button.

- **BLIP** — a real 3D console you can spin, pull apart into seven parts, repaint
  in five colours, and play. The campaign photos and film were shot by Higgsfield
  from the model itself.
- **SUNBIRD** — five illustrated chapters re-printed live in four inks, a sunbird
  that flies through the whole page, and a teapot you hold to pour.
- **NORTHING** — an island generated from a single number. Scroll turns it from
  dawn to a lighthouse night, and one button charts a brand new island.

---

## PROMPT 01 · THE PLAYABLE PRODUCT — BLIP: a console you can actually play

> **Best for:** product launches of any kind — gadgets, headphones, kitchen
> appliances, anything a customer wants to turn over in their hands before they
> buy.

```text
Build a launch website for BLIP, a fictional pocket handheld game console. Use the
Higgsfield MCP for the design and media. Serve it on localhost:8111.

1. Design board first. Generate a 16:9 hero mockup with Higgsfield
   (gpt_image_2_6, high quality): a chunky signal-orange handheld floating on a
   warm near-black stage, a giant bone-white BLIP wordmark behind it, a small top
   nav with one solid orange "Reserve yours" button, mono spec lines bottom left,
   five colour chips bottom right. Look at it and match it.

2. The console is a real 3D model built in three.js code, not a video. Rounded
   slab body, black glass screen, cream d-pad, two round buttons, speaker holes.
   Drag to spin it. Its screen runs a playable 1-bit runner game on a canvas
   texture: Z to jump, X to slide, and the 3D buttons are clickable.

3. Scroll chapters with the console pinned: Play (the game), Inside (it explodes
   into seven labelled parts and four screws), Colours (five chips repaint the
   model and the page accent live), Specs, Reserve.

4. Campaign media from the real model. Screenshot the console on a plain
   background, upload it to Higgsfield as a reference, and generate three
   lifestyle photos (hands only, no faces) and one 10 second launch film with
   Kling 4.0. Put them in the Reserve section.

Rules: solid buttons with plain labels, one accent colour, large readable type,
no glassmorphism or neon, sound off by default, no CDN.

Before you finish, screenshot every chapter and colour, look at each one, and fix
what looks off. Then tell me the Higgsfield credits spent.
```

> **Make it yours:** swap the console for your product and the game for its
> signature moment — a speaker that plays, a camera whose shutter clicks, a
> kettle that boils. The trick that sells it is the **campaign media**: render
> your 3D model, upload it, and Higgsfield shoots photos of that exact product.
> **BLIP cost about 206 credits.**

---

## PROMPT 02 · THE PRINTED STORY — SUNBIRD: tea that travels with the morning

> **Best for:** food and drink brands, coffee roasters, bakeries, makers — any
> business with an origin story worth telling chapter by chapter.

```text
Build a scroll story website for SUNBIRD, a fictional tea company. All artwork
comes from the Higgsfield MCP. Serve it on localhost:8112.

1. Design board first. Generate a 16:9 hero mockup with Higgsfield
   (gpt_image_2_6, high quality): a risograph comic illustration of terraced tea
   gardens at first light, a huge vermilion sun, and a sunbird carrying a tea
   leaf, in four inks only: cream paper, indigo, vermilion, saffron. Indigo
   serif headline "Tea that travels with the morning" and one solid vermilion
   button. Look at it and use it as the style reference for every later image.

2. Artwork. Generate each chapter's scene in that style, and every moving element
   (hero layers, the bird's four wing positions, a train, a teapot, an empty and
   a full tea glass, three tea tins) as its own image on a transparent
   background.

3. Five chapters driven by scroll: The Garden (layered hero with parallax),
   The Wither (drying loft, leaves drifting), The Road (a train crossing a
   viaduct), The Pour, The Teas (three tins with names, tasting notes and
   buttons).

4. Live code on top: a three.js shader re-prints every scene as three ink plates
   on cream paper, chapters swap through growing halftone dots, and the plates
   slip out of register when you scroll fast. The sunbird flies one path through
   the whole page. In The Pour, a solid "Hold to pour" button tilts the teapot,
   fills the glass and raises steam.

Rules: four inks only, solid buttons with plain labels, large readable type, no
gradients, sound off by default, no CDN.

Before you finish, screenshot every chapter, a transition and the pour, look at
each one, and fix what looks off. Then tell me the Higgsfield credits spent.
```

> **Make it yours:** change the four inks and the scenes, keep the structure —
> a story told in five plates, a guide character who flies through all of them,
> and one thing to do with your hands near the end. **Generate every moving piece
> on its own transparent background; one flat picture cannot be animated.**
> **SUNBIRD cost about 69 credits.**

---

## PROMPT 03 · THE LIVING PLACE — NORTHING: an island drawn from one number

> **Best for:** travel, tours, resorts, cabins and retreats — anywhere people buy
> a place and a feeling, and want to see it at every hour.

```text
Build a website for NORTHING, a fictional small-ship expedition company, where
the whole page is one live 3D island. Use the Higgsfield MCP for the design and
media. Serve it on localhost:8113.

1. Design board first. Generate a 16:9 hero mockup with Higgsfield
   (gpt_image_2_6, high quality): a low-poly island with pines, a white
   lighthouse with a coral band, a cabin and a jetty on a deep teal sea at dawn,
   a huge bone-white serif NORTHING wordmark, the line "Small ships. Far
   islands. Eight guests.", one solid coral button, mono coordinates in the
   corners, and a Dawn to Night scale on the right. Look at it and match it.

2. The island is generated in three.js code from a seed number: flat-shaded
   terrain, pines, rocks, lighthouse, cabin, jetty, stylised water with a foam
   line, fog, sky, sun and moon. Keep it clearly visible at every time of day.

3. Scrolling moves the camera and the clock: The Crossing (wide aerial, morning),
   The Landing (low over the jetty, noon), The Summit (the lighthouse at dusk),
   Night Watch (stars, aurora, a sweeping lighthouse beam), then Voyages (three
   trip cards and a closing button).

4. Interactions: a solid "Chart a new island" button morphs the terrain into a
   different island, drag orbits the camera, and pins on the landmarks open a
   small card.

5. Higgsfield media: three voyage card photos in the board's style, a 3D model of
   the boat (image to 3D), and an ambient sea and music loop.

Rules: one coral accent, solid buttons with plain labels, large readable type,
no glassmorphism or neon, sound off by default, no CDN.

Before you finish, screenshot every chapter, every time of day and three
different islands, look at each one, and fix what looks off. Then tell me the
Higgsfield credits spent.
```

> **Make it yours:** the island can be any place generated in code — a vineyard,
> a ski hill, a campground, a golf course. **Scroll as time of day** is the move
> that makes it feel alive, and the **re-seed button** is the one people keep
> clicking. **NORTHING cost about 86 credits.**

---

# Part Two: four more for real businesses

Four new sites on the same recipe, each aimed at a business that pays for a
premium website:

- a **watchmaker** whose watch tells the real time and opens to show a working
  movement (TEMPO);
- a **realtor** whose listing becomes a 3D dollhouse (HALDEN);
- a **pizzeria** where you build your pizza and slide it into a live oven
  (EMBER);
- a **designer** whose portfolio is a tiny world you walk around (SAM REYES).

Each one leans on something Fable 5.2 is strong at: **mechanics, rebuilding from
a reference, simulation and game logic.** And each pairs the wow moment with the
thing the business needs: an order button, a viewing booking, a checkout, a
contact form.

> **Before you paste.** The prompts in Part Two have **not been built yet**, so
> they are the most fun to try first and post what you get. Give each one a fresh
> session and its own port, exactly like Part One.

---

## PROMPT 04 · THE WORKING OBJECT — TEMPO: a watch that tells the real time

> **Best for:** watchmakers, jewellers, engineering firms, bike and tool brands —
> anything whose value is in how it works inside.

```text
Build a launch website for TEMPO, a fictional independent watchmaker, where the
watch is a real-time 3D model built in three.js code that tells the visitor's
actual time. Use the Higgsfield MCP for the design and media. Serve it on
localhost:8114.

1. Design board first. Generate a 16:9 hero mockup with Higgsfield
   (gpt_image_2_6, high quality): a steel automatic watch with a salmon dial
   floating on a deep racing-green stage, a large cream serif TEMPO wordmark, a
   small top nav with one solid cream "Order yours" button. Look at it and match
   it.

2. The watch, in code: polished case, domed crystal, dial with applied markers,
   and hands driven by the visitor's real clock with a smooth sweeping seconds
   hand. Drag to turn it over and see the movement through the glass caseback.

3. Scroll chapters with the watch pinned: The Dial, The Movement (scroll explodes
   the movement into mainspring barrel, gear train, escapement and balance wheel;
   the gears really mesh and turn at the correct ratios and the balance wheel
   ticks), The Straps (leather, steel bracelet and rubber swap live), On The
   Wrist, Order.

4. Higgsfield media: render the watch on a plain background, upload it as a
   reference, and generate three wrist photos (wrists and hands only, no faces)
   and one 10 second macro film of the movement with Kling 4.0. Check the cost
   first.

Rules: one accent colour, solid buttons with plain labels, large readable type,
no glassmorphism or neon, sound off by default (a soft tick when on), no CDN.

Before you finish, screenshot every chapter and strap, look at each one, and fix
what looks off. Then tell me the Higgsfield credits spent.
```

> **Make it yours:** the exploded working mechanism is the move. Swap the
> movement for a bike drivetrain, an espresso machine, a lock or an engine, and
> **ask for the parts to really turn together.** That is where Fable 5.2's
> simulation skills show.

---

## PROMPT 05 · THE OPEN LISTING — HALDEN: a listing you can open up

> **Best for:** realtors, home builders, architects, interior designers,
> short-term rentals — any listing where buyers want to understand the layout.

```text
Build a property listing website for 14 Halden Road, a fictional modern family
home, where the house is an interactive 3D dollhouse built in three.js code. Use
the Higgsfield MCP for the design and media. Serve it on localhost:8115.

1. Design board and plan first. Generate with Higgsfield (gpt_image_2_6, high
   quality): a 16:9 hero mockup of a warm editorial listing site with the house
   at golden hour, a clean top-down floor plan of a two-storey, four-bedroom home
   with labelled rooms, and a photoreal exterior. Look at all three and build the
   house to match the plan.

2. The dollhouse, in code: walls, doors, windows, stairs, simple furniture and a
   roof that lifts off. Soft daylight, clearly lit, never murky.

3. Scroll chapters: The Street (a slow orbit of the exterior), Open It Up (the
   roof lifts and the floors separate), Room by Room (the camera flies into each
   room with its name and size), The Light (a sun slider moves daylight through
   the windows from morning to evening), The Details.

4. Interactions: click any room to fly into it, a floor switcher, and a "Book a
   viewing" card with time slots that honestly says nothing was sent. Add a
   simple mortgage calculator with a live monthly figure.

5. Higgsfield media: three photoreal interior photos that match the plan
   (kitchen, living room, main bedroom) for room cards, and one 10 second drone
   film of the exterior with Kling 4.0. Check the cost first.

Rules: one accent colour, solid buttons with plain labels, large readable type,
no glassmorphism or neon, no CDN.

Before you finish, screenshot every chapter and every room, look at each one, and
fix what looks off. Then tell me the Higgsfield credits spent.
```

> **Make it yours:** this one shows off Fable 5.2 **rebuilding from a visual
> reference** — the floor plan Higgsfield draws becomes the 3D house. Give it a
> real floor plan instead and you have a listing site for an actual property.

---

## PROMPT 06 · THE BUILD-THEN-BAKE — EMBER: build it, then bake it

> **Best for:** restaurants, bakeries, cafes, food trucks, meal kits — anywhere
> the fun is in making something and watching it cook.

```text
Build a website for EMBER, a fictional wood-fired pizzeria, where visitors build
their pizza in real-time 3D and slide it into a live oven. Use the Higgsfield MCP
for the design and media. Serve it on localhost:8116.

1. Design board first. Generate a 16:9 hero mockup with Higgsfield
   (gpt_image_2_6, high quality): a glowing brick dome oven in a dark, warm room,
   a blistered pizza on a wooden peel, a huge cream EMBER wordmark, one solid
   tomato-red "Order now" button. Look at it and match it.

2. The pizza, in three.js code: a round of dough you can stretch with a drag.
   Toppings (tomato, mozzarella, basil, pepperoni, mushrooms, chilli) drop from
   above with simple physics and land where you click. A running price updates as
   you add them.

3. The oven: slide the pizza in with a solid "Into the oven" button. The fire is
   a simulated flicker that lights the room, and a 90 second bake runs in about
   ten seconds: the crust puffs and chars at the edges, the cheese melts and
   bubbles, steam rises. Then the pizza slides out and the order card opens.

4. Scroll chapters around it: The Fire (the oven at night), Build Yours (the
   builder), The Bake, The Menu (six pizzas with prices), Visit (hours and
   address).

5. Higgsfield media: two photos of the dining room and the pizzaiolo at work
   (hands only, no faces), one 10 second film of flames in the oven with
   Kling 4.0, and a crackling fire sound loop. Check the cost first.

Rules: one accent colour, solid buttons with plain labels, large readable type,
no glassmorphism or neon, sound off by default, no CDN.

Before you finish, screenshot the builder with toppings, the bake halfway and
finished, and every chapter. Fix what looks off, then tell me the Higgsfield
credits spent.
```

> **Make it yours:** the **build-then-transform loop** works for any
> made-to-order product — a burger, a bouquet, a cake, a custom sneaker. The
> transformation is a simulation in code, so the result is different every time
> someone plays.

---

## PROMPT 07 · THE WALKABLE PORTFOLIO — SAM REYES: a portfolio you walk around

> **Best for:** designers, developers, creators, agencies and personal brands —
> anyone whose website is the first thing a client judges them by.

```text
Build a personal portfolio website for Sam Reyes, a fictional product designer,
as a tiny 3D world the visitor walks around. Use the Higgsfield MCP for the
design and media. Serve it on localhost:8117.

1. Design board first. Generate a 16:9 hero mockup with Higgsfield
   (gpt_image_2_6, high quality): a small floating low-poly island town at sunset
   with four little buildings, a path, trees and a character standing in the
   middle, the name "Sam Reyes" in a big friendly sans, and one solid "Start
   exploring" button. Look at it and match it.

2. The world, in three.js code: the island, the path, the trees and four
   buildings, each one a section (Work, About, Lab, Contact) with a sign. Soft
   warm light that stays clearly visible.

3. The character: generate a full-body character on a plain background with
   Higgsfield, then turn it into a rigged, walking 3D model with image to 3D
   (rigging and a walk animation on). Check the cost first, and keep a simple
   code-built character as the fallback. Move with the arrow keys or WASD, or
   click anywhere to walk there. The camera follows smoothly.

4. Walking up to a building opens its panel: Work shows six project cards with
   images, About a short bio, Lab small experiments, Contact a form that honestly
   says nothing was sent. Generate the six project images with Higgsfield in one
   consistent style.

5. Accessibility: a clear "Skip to the normal site" button that shows the same
   content as a plain scrolling page.

Rules: one accent colour, solid buttons with plain labels, large readable type,
no glassmorphism or neon, sound off by default, no CDN.

Before you finish, screenshot the world, each building's panel and the plain
version. Fix what looks off, then tell me the Higgsfield credits spent.
```

> **Make it yours:** put yourself in it. Upload a photo of yourself as the
> reference for the character, swap the four buildings for your own sections, and
> fill Work with your real projects. **This is the one that leans hardest on
> Fable 5.2's game-building skills.**

---

# Five power-ups for any build

Paste any of these into the **same session** after a site is running. Each adds
one of the moves that made these builds feel expensive.

### 1. MAKE IT FEEL PREMIUM

```text
Look at the whole site as a picky art director. List the five things that look
generic or crowded, then fix them: bigger type, more space, one accent colour
owned by the main button, calmer motion. Screenshot before and after.
```

### 2. THE COLOUR SWITCHER

```text
Add a row of colour chips that repaint the 3D model live and re-theme the small
accents on the page. Keep the main button a solid, readable colour in every
option. Verify each chip in a screenshot.
```

### 3. CAMPAIGN MEDIA FROM THE MODEL

```text
Render the 3D model on a plain light background from three angles, upload the
renders to Higgsfield as references, and generate four lifestyle photos and one
10 second film of that exact product. Check the cost first and put them in a
closing section.
```

### 4. SOUND THAT FOLLOWS THE ACTION

```text
Add a sound button, off by default. Make short Web Audio sounds for the big
moments (a click, a pour, a tick) and one ambient loop from Higgsfield. Nothing
plays until the visitor turns it on.
```

### 5. READY TO FILM

```text
Get this ready to record: every library bundled locally, a double-click launcher
that serves it on its own port and opens the browser, a lower resolution on slow
machines, and a ?shot= link that pins any chapter for screenshots. Then open it
in a real browser and click through everything.
```

---

# Quick reference

### Ports

| Site | Port |
|---|---|
| BLIP | 8111 |
| SUNBIRD | 8112 |
| NORTHING | 8113 |
| TEMPO | 8114 |
| HALDEN | 8115 |
| EMBER | 8116 |
| SAM REYES | 8117 |

### Credit budget per build

| Tier | Credits | When |
|---|---|---|
| Lean | ~69 | Few images, no film |
| Standard | ~86 | Images + one film + small 3D |
| Full | ~206 | Images + film + Seedance test + music |

### The recipe (every prompt)

1. **Design board first** with Higgsfield (`gpt_image_2_6`, high quality).
2. **Live code** in three.js — geometry, game, shader, simulation.
3. **Higgsfield media** — photos, film, 3D model, music — *always* with a cost check.
4. **Screenshot check** at the end — look, fix, report credits spent.
5. **Rules block** — one accent, solid buttons, readable type, no glassmorphism/neon, sound off, no CDN.

---

# Notas de configuração

Conversão do PDF original para `.md` configurado para uso como skill / project
instruction:

- **Frontmatter YAML** com `name`, `description`, `version`, `author`, `tags`,
  `tools_required`, `ports` e `credits` — pronto para Claude Code / Claude
  Desktop / ChatGPT / Gemini.
- **Prompts preservados verbatim** (em inglês, como no original) — são para ser
  colados diretamente no Claude Code junto com o MCP do Higgsfield.
- **Tabela de custos** reorganizada em duas tabelas Markdown nativas (Tools e
  Sites) — no PDF original vinha como HTML `<table>` embutido.
- **"Make it yours"** convertido em blockquotes destacados, um por prompt.
- **Power-ups** numerados e mantidos como blocos `text` copiáveis.
- **Seção "Quick reference"** adicionada para consulta rápida (portas, faixas de
  crédito e receita de 5 passos).
- **Idioma:** corpo em inglês (fiel ao original); notas de configuração em
  português do Brasil.
- **Correções:** nenhum comando FFmpeg presente neste PDF; nenhum erro técnico
  a corrigir. O pack usa apenas Claude Code + Higgsfield MCP + three.js.

> **Requisitos de ambiente:** Claude Code em plano pago com Fable 5.2 +
> Higgsfield como MCP server + Chrome para teste. Cada build em sessão nova, em
> **high effort**, sem interromper antes dos 40–50 minutos.

---
