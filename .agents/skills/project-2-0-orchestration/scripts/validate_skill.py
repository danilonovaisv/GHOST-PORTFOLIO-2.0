#!/usr/bin/env python3
"""Validate this skill's restricted format without dependencies or file writes.

This is not a general YAML parser or the official skills-ref validator.
Accepted frontmatter: one plain ``name`` and one two-space-indented
``description: >-`` block. External agent/skill files are checked by path only.
"""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path, PurePosixPath
import re
import sys
from urllib.parse import unquote, urlsplit


CANONICAL_NAME = "project-2-0-orchestration"
HEADINGS = [
    "## 1. Propósito e Casos de Uso",
    "## 2. Pré-requisitos e Ferramentas",
    "## 3. Procedimento Passo a Passo (SOP)",
    "## 4. Regras Operacionais e Restrições (Guardrails)",
    "## 5. Critérios de Conclusão (Definition of Done)",
]
TEXT_SUFFIXES = {".md", ".json", ".yaml", ".yml", ".txt", ".py", ".sh", ".js", ".ts", ".toml", ".csv"}
PRIVATE_NAMES = {".env", ".envrc", ".ssh", ".git", ".npmrc", ".pypirc", ".netrc", "credentials.json", "auth.json", "secrets.json", "id_rsa", "id_ed25519", "id_ecdsa", "id_dsa"}
PRIVATE_SUFFIXES = {".pem", ".key", ".p12", ".pfx", ".crt", ".cer", ".der", ".jks", ".keystore"}
CONFIG_SUFFIXES = {".json", ".jsonc", ".yaml", ".yml", ".toml", ".ini", ".cfg", ".conf"}
SECRET_PATTERNS = (
    re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH |DSA |ENCRYPTED )?PRIVATE KEY-----"),
    re.compile(r"\b(?:AKIA|ASIA)[A-Z0-9]{16}\b"),
    re.compile(r"\bgh[pousr]_[A-Za-z0-9]{30,}\b"),
    re.compile(r"\bgithub_pat_[A-Za-z0-9_]{40,}\b"),
    re.compile(r"\bsk-(?:proj-|svcacct-)?[A-Za-z0-9_-]{32,}\b"),
    re.compile(r"\bsk_live_[A-Za-z0-9]{20,}\b"),
)


class JsonParser(argparse.ArgumentParser):
    def error(self, message: str) -> None:
        print(json.dumps({"status": "error", "errors": [message]}, ensure_ascii=False))
        raise SystemExit(2)


def inside(path: Path, boundary: Path) -> bool:
    return path == boundary or boundary in path.parents


def sensitive(path: Path) -> bool:
    """Classify by path alone: never open a credential/config file to decide."""
    if path.suffix.lower() in PRIVATE_SUFFIXES:
        return True
    for part in path.parts:
        lowered = part.lower()
        if lowered in PRIVATE_NAMES or lowered.startswith(".env"):
            return True
        normalized = re.sub(r"(?<=[a-z0-9])(?=[A-Z])", "-", part).lower().replace("_", "-")
        tokens = set(re.findall(r"[a-z0-9]+", normalized))
        if tokens & {"credential", "credentials", "secret", "secrets", "serviceaccount", "serviceaccounts", "login", "logins"}:
            return True
        if re.search(r"(?:^|[.\-])service-accounts?(?:[.\-]|$)", normalized):
            return True
        # MCP documentation is allowed; configuration files and dedicated config
        # directories are refused, including .mcp/config.{json,yaml,toml,ini}.
        if "mcp" in tokens and (
            Path(part).suffix.lower() in CONFIG_SUFFIXES
            or normalized.lstrip(".") in {"mcp", "mcp-config", "mcp-servers"}
        ):
            return True
    return False


def checked_path(base: Path, relative: str, *, allow_parent: bool = False) -> Path:
    """Reject traversal and outward symlinks before inspecting a referenced file."""
    pure = PurePosixPath(relative)
    if not relative or "\\" in relative or pure.is_absolute() or (".." in pure.parts and not allow_parent) or ":" in relative:
        raise ValueError("caminho deve ser relativo, POSIX e sem traversal")
    if sensitive(Path(relative)):
        raise ValueError("caminho sensível recusado sem leitura")
    current = base
    for part in pure.parts:
        if part == "..":
            if current == base:
                raise ValueError("caminho escapa do escopo")
            current = current.parent
            continue
        current = current / part
        if current.is_symlink():
            current = current.resolve(strict=True)
            if not inside(current, base):
                raise ValueError("symlink externo recusado")
    resolved = current.resolve(strict=True)
    if not inside(resolved, base):
        raise ValueError("caminho resolve fora do escopo")
    return resolved


def check_ownership(relative: str, root: Path | None) -> None:
    """Check ownership declarations without reading content or expanding globs."""
    pure = PurePosixPath(relative)
    if (
        not pure.parts or pure.is_absolute() or ".." in pure.parts
        or "\\" in relative or ":" in relative or relative.startswith("~")
        or any(ord(character) < 32 for character in relative)
    ):
        raise ValueError("owns exige caminho relativo POSIX, sem traversal ou escopo raiz")
    if sensitive(Path(relative)):
        raise ValueError("owns contém caminho sensível")
    if root is None:
        return
    current = root
    for part in pure.parts:
        if any(character in part for character in "*?["):
            break  # Future matches require their own concrete-path preflight.
        current = current / part
        if current.is_symlink():
            current = current.resolve(strict=True)
            if not inside(current, root):
                raise ValueError("owns contém symlink externo")
        if not inside(current.resolve(strict=False), root):
            raise ValueError("owns escapa da raiz do projeto")


def markdown_prose(content: str) -> str:
    """Exclude fenced examples; links in runnable prose remain verifiable."""
    lines: list[str] = []
    fence: str | None = None
    for line in content.splitlines():
        marker = re.match(r"^\s*(`{3,}|~{3,})", line)
        if marker:
            run = marker.group(1)
            if fence is None:
                fence = run
            elif run[0] == fence[0] and len(run) >= len(fence):
                fence = None
            continue
        if fence is None:
            lines.append(line)
    return re.sub(r"`+[^`\n]*`+", "", "\n".join(lines))


def link_targets(content: str) -> list[str]:
    prose = markdown_prose(content)
    inline = re.findall(r"!?\[[^\]\n]*\]\(\s*(<[^>\n]+>|[^\s)]+)(?:\s+['\"][^\n]*?['\"])?\s*\)", prose)
    reference = re.findall(r"^\s*\[[^\]\n]+\]:\s*(<[^>\n]+>|\S+)", prose, re.MULTILINE)
    return [target[1:-1] if target.startswith("<") else target for target in inline + reference]


def parse_frontmatter(text: str) -> tuple[str, str]:
    lines = text.splitlines()
    if not lines or lines[0] != "---":
        raise ValueError("frontmatter deve começar com ---")
    try:
        end = lines.index("---", 1)
    except ValueError as exc:
        raise ValueError("frontmatter sem delimitador final") from exc
    fields: dict[str, str] = {}
    position = 1
    while position < end:
        line = lines[position]
        if line.startswith("name: ") and "name" not in fields:
            fields["name"] = line.removeprefix("name: ")
            position += 1
        elif line == "description: >-" and "description" not in fields:
            position += 1
            pieces: list[str] = []
            while position < end and lines[position].startswith("  "):
                item = lines[position][2:]
                if not item or item.startswith((" ", "\t")) or "\t" in item:
                    raise ValueError("description exige linhas não vazias com exatamente dois espaços de indentação")
                pieces.append(item)
                position += 1
            if not pieces:
                raise ValueError("description: >- exige conteúdo indentado")
            fields["description"] = " ".join(pieces)
        else:
            raise ValueError("subconjunto aceito: apenas name simples e description: >-; campos extras, repetidos ou YAML avançado são recusados")
    if set(fields) != {"name", "description"}:
        raise ValueError("name e description são obrigatórios")
    return fields["name"], fields["description"]


def run(args: argparse.Namespace) -> tuple[dict, int]:
    report: dict = {
        "schema_version": 1,
        "status": "pass",
        "checks": [],
        "errors": [],
        "warnings": [],
        "stats": {"files": 0, "python_files": 0, "local_links": 0, "roles": 0},
        "limitations": [
            "Valida somente o subconjunto de frontmatter documentado; execute também o validador YAML oficial.",
            "Detecção de segredos é heurística e não substitui scanner dedicado; conteúdos suspeitos nunca são exibidos.",
            "Não executa scripts, agentes, MCPs, testes do site ou validação funcional da orquestração.",
            "owns declara escopo: verifica formato e prefixos existentes, permite caminhos futuros e não expande globs; cada arquivo concreto exige preflight no uso.",
        ],
    }

    def check(key: str, ok: bool, detail: str) -> None:
        report["checks"].append({"id": key, "status": "pass" if ok else "fail", "detail": detail})
        if not ok:
            report["errors"].append({"id": key, "detail": detail})

    try:
        skill = args.skill.resolve(strict=True)
        root = args.root.resolve(strict=True) if args.root else None
        if not skill.is_dir() or (root and not root.is_dir()):
            raise ValueError("--skill e --root devem apontar para diretórios existentes")
        if root and not inside(skill, root):
            raise ValueError("--skill resolve fora de --root")
    except (OSError, RuntimeError, ValueError) as exc:
        report.update(status="error", errors=[{"id": "arguments", "detail": str(exc)}])
        return report, 2
    report["skill"] = str(skill)
    report["root"] = str(root) if root else None
    if sensitive(Path(skill.name)) or not (skill / "SKILL.md").is_file() or (skill / "SKILL.md").is_symlink():
        check("skill-file", False, "o escopo deve ser um pacote não sensível com SKILL.md regular; nenhuma varredura foi iniciada")
        report["status"] = "fail"
        return report, 1
    files: list[Path] = []
    stack = [skill]
    while stack:
        directory = stack.pop()
        try:
            entries = sorted(directory.iterdir())
        except OSError as exc:
            check("package-access", False, f"{directory.relative_to(skill)}: {type(exc).__name__}")
            continue
        for entry in entries:
            relative = entry.relative_to(skill)
            if sensitive(relative):
                check("sensitive-path", False, f"{relative}: recusado sem ler conteúdo")
                continue
            try:
                resolved = checked_path(skill, relative.as_posix())
                if entry.is_symlink():
                    check("package-symlink", True, f"{relative}: destino interno verificado")
                    continue  # The real internal entry is scanned in its own location.
                if resolved.is_dir():
                    stack.append(entry)
                elif resolved.is_file():
                    files.append(entry)
                else:
                    check("file-kind", False, f"{relative}: tipo especial recusado")
            except (OSError, RuntimeError, ValueError) as exc:
                check("package-path", False, f"{relative}: {exc}")
        if len(files) + len(stack) > 2000:
            check("package-size", False, "pacote excede limite de 2000 arquivos/diretórios")
            break
    report["stats"]["files"] = len(files)
    contents: dict[Path, str] = {}
    for file in files:
        relative = file.relative_to(skill)
        if file.suffix.lower() not in TEXT_SUFFIXES:
            report["warnings"].append(f"{relative}: arquivo não textual não inspecionado")
            continue
        try:
            if file.stat().st_size > 2_000_000:
                check("file-size", False, f"{relative}: excede limite de leitura de 2 MB")
                continue
            data = file.read_bytes()
            content = data.decode("utf-8")
            contents[file] = content
            check("secret-scan", not any(pattern.search(content) for pattern in SECRET_PATTERNS), f"{relative}: verificação heurística sem expor conteúdo")
            if file.suffix == ".py":
                compile(data, str(file), "exec", dont_inherit=True)
                report["stats"]["python_files"] += 1
                check("python-syntax", True, str(relative))
        except SyntaxError as exc:
            check("python-syntax", False, f"{relative}: SyntaxError na linha {exc.lineno}; conteúdo omitido")
        except (OSError, UnicodeError, ValueError) as exc:
            check("file-read", False, f"{relative}: {type(exc).__name__}")
    skill_file = skill / "SKILL.md"
    if skill_file not in contents:
        check("skill-file", False, "SKILL.md regular, UTF-8 e legível é obrigatório")
    else:
        main = contents[skill_file]
        check("line-limit", len(main.splitlines()) < 400, f"{len(main.splitlines())} linhas; exigido <400")
        check("byte-limit", len(main.encode("utf-8")) < 24000, f"{len(main.encode('utf-8'))} bytes; exigido <24000")
        try:
            name, description = parse_frontmatter(main)
            check("name", bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name)) and len(name) <= 64 and name == skill.name, "nome kebab-case ASCII, até 64 caracteres e igual à pasta")
            check("description", 0 < len(description) <= 1024, f"{len(description)} caracteres; exigido 1–1024")
        except ValueError as exc:
            check("frontmatter-subset", False, str(exc))
        headings = [line for line in markdown_prose(main).splitlines() if line.startswith("## ")]
        check("canonical-sections", headings == HEADINGS, "cinco seções canônicas, exatamente uma vez e na ordem especificada")
    for file, content in contents.items():
        if file.suffix != ".md":
            continue
        for target in link_targets(content):
            try:
                parsed = urlsplit(target)
                if parsed.scheme in {"http", "https", "mailto"} or target.startswith("//") or target.startswith("#"):
                    continue
                if parsed.scheme or not parsed.path:
                    raise ValueError("protocolo ou caminho local inválido")
                local = unquote(parsed.path)
                candidate = file.parent / local
                relative = candidate.relative_to(skill)
                checked_path(skill, relative.as_posix(), allow_parent=True)
                report["stats"]["local_links"] += 1
            except (OSError, RuntimeError, ValueError) as exc:
                detail = str(exc) if isinstance(exc, ValueError) else type(exc).__name__
                visible = "[redigido]" if any(pattern.search(target) for pattern in SECRET_PATTERNS) else target[:240]
                check("local-link", False, f"{file.relative_to(skill)}: link local {visible!r} inválido ({detail})")
    routing = skill / "assets" / "agent-routing.json"
    if routing not in contents:
        check("routing-file", False, "assets/agent-routing.json regular e legível é obrigatório")
    else:
        try:
            mapping = json.loads(contents[routing])
            if not isinstance(mapping, dict) or type(mapping.get("schema_version")) is not int or mapping["schema_version"] != 1:
                raise ValueError("schema_version deve ser o inteiro 1")
            roles = mapping.get("roles")
            if not isinstance(roles, list) or not roles:
                raise ValueError("roles deve ser uma lista não vazia")
            names: set[str] = set()
            dependencies: dict[str, list[str]] = {}
            for role in roles:
                if not isinstance(role, dict):
                    raise ValueError("cada role deve ser um objeto")
                for field in ("role", "agent", "agent_id"):
                    if not isinstance(role.get(field), str) or not role[field].strip():
                        raise ValueError(f"campo {field} deve ser string não vazia")
                if role["role"] in names:
                    raise ValueError("role duplicada")
                names.add(role["role"])
                for field in ("skills", "owns", "depends_on"):
                    value = role.get(field)
                    if not isinstance(value, list) or any(not isinstance(item, str) or not item.strip() for item in value):
                        raise ValueError(f"campo {field} deve ser lista de strings não vazias")
                for owned in role["owns"]:
                    check_ownership(owned, root)
                if not role["skills"]:
                    raise ValueError("cada role deve selecionar ao menos uma skill")
                when = role.get("when")
                if not ((isinstance(when, str) and when.strip()) or (isinstance(when, list) and when and all(isinstance(item, str) and item.strip() for item in when))):
                    raise ValueError("when deve ser string não vazia ou lista não vazia de strings")
                dependencies[role["role"]] = role["depends_on"]
                if root:
                    agent = checked_path(root, role["agent"])
                    if not agent.is_file() or agent.suffix != ".md":
                        raise ValueError("agent deve apontar para arquivo .md existente")
                    for value in role["skills"]:
                        selected = checked_path(root, value)
                        if selected.is_dir():
                            selected = checked_path(root, (selected.relative_to(root) / "SKILL.md").as_posix())
                        if not selected.is_file() or selected.name != "SKILL.md":
                            raise ValueError("skill selecionada deve conter/apontar para SKILL.md existente")
            for name, pending in dependencies.items():
                if any(item not in names or item == name for item in pending):
                    raise ValueError("depends_on contém role ausente ou autorreferência")
            finished: set[str] = set()
            while len(finished) < len(names):
                available = {name for name in names - finished if set(dependencies[name]) <= finished}
                if not available:
                    raise ValueError("depends_on contém ciclo")
                finished |= available
            report["stats"]["roles"] = len(roles)
            check("agent-routing", True, "schema, campos e dependências verificados; referências conferidas somente por caminho" if root else "schema, campos e dependências verificados")
            if not root:
                report["warnings"].append("Sem --root: existência dos agents e skills do projeto não foi verificada")
        except (OSError, RuntimeError, ValueError, TypeError, KeyError) as exc:
            check("agent-routing", False, str(exc) if isinstance(exc, ValueError) else type(exc).__name__)
    if args.check_adapters:
        canonical = root / ".agents" / "skills" / CANONICAL_NAME
        for adapter in (".claude", ".codex"):
            relative = f"{adapter}/skills/{CANONICAL_NAME}"
            try:
                resolved = checked_path(root, relative)
                expected = checked_path(root, canonical.relative_to(root).as_posix())
                check("adapter", resolved == expected == skill, f"{relative}: deve resolver para a skill canônica")
            except (OSError, RuntimeError, ValueError) as exc:
                check("adapter", False, f"{relative}: {exc}")
    report["status"] = "fail" if report["errors"] else "pass"
    return report, 1 if report["errors"] else 0


def main() -> int:
    parser = JsonParser(description=__doc__)
    parser.add_argument("--skill", type=Path, required=True, help="Diretório da skill a validar")
    parser.add_argument("--root", type=Path, help="Raiz do projeto para conferir referências e adaptadores")
    parser.add_argument("--check-adapters", action="store_true", help="Exigir adaptadores Claude/Codex resolvendo para a mesma skill")
    args = parser.parse_args()
    if args.check_adapters and args.root is None:
        parser.error("--check-adapters exige --root")
    if sys.version_info < (3, 11):
        parser.error("Python 3.11 ou superior é obrigatório")
    report, code = run(args)
    print(json.dumps(report, ensure_ascii=False, indent=2))
    return code


if __name__ == "__main__":
    raise SystemExit(main())
