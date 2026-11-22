# 03-DASHBOARD

## 0. Estrutura de arquivos da sessão

- `src/app/admin/(protected)/page.tsx`

## 1. Objetivo da sessão

Exibir visão rápida operacional (projetos, tags, destaques Home/Portfólio).

## 2. Estratégia de dados

- contagens por tabelas `portfolio_projects` e `portfolio_tags`.
- **current code state:** queries are executed sequentially (not in parallel).

## 3. Pontos fortes

- leitura rápida de estado do CMS.
- links diretos para áreas de edição.

## 4. Inconformidades observadas

- Inconformidade crítica de performance: migrar consultas de métricas para `Promise.all` para reduzir latência total do dashboard.
- Inconformidade baixa: incluir tratamento visual de erro parcial nas métricas para cenários de latência/falha seletiva.

## 5. Atualização de estado — 2026-03-06

- `src/app/admin/(protected)/page.tsx` agora resolve `projects`, `tags`, `featured_on_home` e `featured_on_portfolio` em paralelo com `Promise.all`.
- O dashboard preserva a leitura individual de `error?.message` por card, então falhas parciais continuam localizadas.

## 6. Atualização de estado — 2026-03-08

- Home e `/portfolio` passaram a compartilhar um shuffle determinístico por janela diária com preservação de prioridade para `isFeatured`.
- Em `/portfolio`, o grupo destacado continua vindo primeiro, mas os itens restantes rotacionam sem quebrar o peso editorial.
- Os cards destacados da Home deixaram de repetir sempre a mesma animação: a variante de fundo agora é sorteada no mount entre as três opções Ghost.

## 7. Atualização de estado — 2026-11-13 (Migração Cloudflare D1)

- O dashboard do Admin (`src/app/admin/(protected)/page.tsx`) foi refatorado para consultar agregações de contagem diretamente do banco local/edge Cloudflare D1 (`portfolio-db`) usando consultas SQL nativas (`SELECT COUNT(*) FROM portfolio_projects`, etc.).
- Mantido fallback transparente para o Supabase caso o D1 não retorne registros no ambiente de desenvolvimento.
- Resultado: Carregamento instantâneo do dashboard sem bloqueio de cota de API ou cobranças de egress do Supabase.
