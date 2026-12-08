# Changelog

## Unreleased

### Added — 2026-12-08

- Skill `project-2-0-orchestration` com fluxo PREVC, plano/aprovação, delegação aos
  agentes existentes, verificações por impacto e atualização de blueprint/ADR.
- Referências de contexto, governança, segurança, MCP, qualidade e portabilidade;
  oito templates, mapa de 21 papéis/19 agentes e cinco scripts Python.
- Validação estrutural e testes de segurança/idempotência dos helpers.

### Changed — 2026-12-08

- Entrada `AGENTS.md` aponta à orquestração e orienta inventário atual das skills.
- Adaptador Claude Code usa symlink para a fonte canônica. O alias macOS original
  de `.codex/skills` foi preservado em `.codex/skills.finder-alias` e substituído
  nesse caminho por um symlink Git relativo à mesma pasta de skills.
- Blueprint de tooling e `ADR-09-11` documentam a proposta, limites e verificação.

Esta entrada registra tooling/documentação em branch de revisão; não é release
do site nem certificação dos gates de runtime do portfólio.
