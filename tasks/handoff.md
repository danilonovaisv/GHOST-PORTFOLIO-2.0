# Handoff do GHOST-RM-01

- **Estado:** `HANDOFF_WITH_BLOCKERS` para a certificação global.
- **Revisão:** [Plano aprovado](plan.md) · [Registro de aprovação](approval.md) · [Verificação](verification.md).
- **Branch:** `codex/reduced-motion`, baseline `fcecd2f1`, commits de aplicação `86b1aeed` e `447dbd6b`.
- **Prévia local do build:** [Home](http://127.0.0.1:4320/) · [Sobre](http://127.0.0.1:4320/sobre).

| Área | Resultado |
| --- | --- |
| Home | Ghost estático com texto legível sob `reduce`. Manifesto e segundo vídeo partem de um quadro baseado na identidade visual e apresentam reprodução manual. |
| Sobre | Os MP4 e o pôster voltaram a carregar. O modo normal usa a abertura fixa e scrub bidirecional. O modo reduzido lê seis momentos em fluxo e inicia o filme mediante ação explícita. |
| Site público | Os deslocamentos decorativos dos cartões e a escala dos logotipos respeitam o modo reduzido. |
| Documentação | Changelog, Design System, arquitetura de mídia, roteiro de Sobre e ADR-09-12 registram a decisão e a execução. |

Typecheck, suíte de sete testes e build passaram. A matriz Chromium cobriu 60 combinações e WebKit confirmou os estados principais em duas larguras. O lint encerrou sem erros, com 13 avisos preexistentes. O axe ainda identifica contraste insuficiente em textos que já estavam na baseline. A mídia real do CDN da Home e os gates integrais discriminados no relatório seguem sem certificação.

Para revisar, use `git diff fcecd2f1..codex/reduced-motion` na worktree anexada. A reversão é feita por commit, preservando os arquivos de mídia e o trabalho posterior. Merge e publicação têm aprovação própria.
