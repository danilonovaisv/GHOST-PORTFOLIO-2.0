# CLAUDE.md — Claude Code Adapter for GHOST-PORTFOLIO-2.0

Read [`AGENTS.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/AGENTS.md) and [`.context/active-state.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/active-state.md) at the start of every session.

## Operational Protocol
- **Canonical Context:** `.context/`
- **Agents, Skills, Rules & Workflows:** `.agents/`
- **Methodology:** PREVC (`PLANNING → REVIEW → EXECUTION → VALIDATION → CONFIRMATION`)
- **Design System:** Ghost Design System 2.0 (`.context/DESIGN-SYSTEM.md`) — Void Black `#040013`, Brand Blue `#0048FF`, Ghost Cyan `#4FE6FF`, `Manrope` Variable + `PPSupplyMono`, `.std-grid` (`4/8/12` cols).
- **Quality Gates:** `.context/QUALITY-GATES.md` (`QG-01` through `QG-15` must report `PASS`, `FAIL`, or `NOT VERIFIED` with execution evidence).

## Context Navigation Protocol
1. **Graphify First:** Query the local graph (`graphify query "<question>"`) before opening multiple source files. Check `graphify-out/GRAPH_REPORT.md` for architecture and topology. Never treat Graphify as a substitute for real source code.
2. **Mother Brain Second:** Query Mother Brain at `/Users/danilonovais/OBSIDIAN` (`02-projects/ghost-portfolio-2/project.md`) for durable decisions, persistent context and ADRs. Never treat Mother Brain as a substitute for live project working tree state.
3. **Source Files Third:** Inspect and edit raw source code (`src/`, `tests/`) directly when executing implementation tasks or when higher layers require concrete code details.


