#!/usr/bin/env python3
"""Inventário somente leitura, em JSON; Python 3.11+, biblioteca padrão.

O parser extrai um subconjunto de frontmatter para descoberta. Não valida YAML.
Não executa scripts do projeto, rede, instalações, configurações MCP ou writes.
"""

from __future__ import annotations

import argparse
import csv
import json
import os
from pathlib import Path
import re
import stat
import subprocess
from collections import Counter
from typing import Any


MAX_BYTES = 256 * 1024
MAX_ENTRIES = 20_000
IGNORED_DIRS = {
    ".git", "node_modules", ".next", "build", "dist", ".pnpm-store",
    ".venv", "venv", "__pycache__", ".ssh", ".aws", ".azure", ".gnupg",
}
SECRET_SUFFIXES = {".pem", ".key", ".p12", ".pfx", ".crt", ".cer", ".der", ".keystore", ".jks"}
CONFIG_SUFFIXES = {".json", ".jsonc", ".yaml", ".yml", ".toml", ".ini", ".cfg", ".conf"}
PRIVATE_NAMES = {".netrc", ".npmrc", ".pypirc", "auth.json", "config.json"}
PRIVATE_TOKENS = {
    "credential", "credentials", "secret", "secrets", "password", "passwords",
    "login", "logins", "serviceaccount", "serviceaccounts",
}
METADATA_KEYS = {"id", "name", "description", "role", "tier", "skills", "tools", "version", "origin"}
DOC_SUFFIXES = {".md", ".mdx", ".rst", ".txt"}
SCRIPT_PATTERN = re.compile(r"\bpnpm\s+(?:run\s+)?([A-Za-z][A-Za-z0-9:_-]*)")
PNPM_BUILTINS = {"audit", "install", "add", "remove", "update", "exec", "dlx", "list", "why", "store"}
SENSITIVE_METADATA = re.compile(
    r"(?i)(?:--(?:api[-_]?key|token|password|secret|private[-_]?key)\b"
    r"|authorization\s*:|\bbearer\s+\S+"
    r"|\b[\w-]*(?:api[_-]?key|token|password|secret|private[_-]?key)[\w-]*\s*[:=]"
    r"|-----BEGIN (?:[A-Z ]+)?PRIVATE KEY-----"
    r"|\bgh[pousr]_[A-Za-z0-9]{20,}|\bgithub_pat_[A-Za-z0-9_]{20,}"
    r"|\bsk-(?:proj-|svcacct-)?[A-Za-z0-9_-]{20,}|\b(?:AKIA|ASIA)[A-Z0-9]{16}\b)"
)


def safe_metadata(value: Any) -> Any:
    """Omita o campo inteiro se houver marcador reconhecível de credencial."""
    if isinstance(value, dict):
        return "[metadata omitted: unsupported structure]"
    if isinstance(value, list):
        return [safe_metadata(item) for item in value]
    if isinstance(value, str) and SENSITIVE_METADATA.search(value):
        return "[metadata omitted: sensitive indicator]"
    return value


def is_sensitive(path: Path) -> bool:
    """Bloqueie arquivos de credenciais pelo caminho antes de abri-los."""
    for part in path.parts:
        lower = part.lower()
        if lower.startswith(".env") or lower in IGNORED_DIRS:
            return True
        if lower in PRIVATE_NAMES:
            return True
        if re.fullmatch(r"id_(?:rsa|dsa|ecdsa|ed25519)(?:\.pub)?", lower):
            return True
        normalized = re.sub(r"(?<=[a-z0-9])(?=[A-Z])", "-", part).lower().replace("_", "-")
        tokens = set(re.findall(r"[a-z0-9]+", normalized))
        if tokens & PRIVATE_TOKENS:
            return True
        if re.search(r"(?:^|[.\-])service-accounts?(?:[.\-]|$)", normalized):
            return True
        if "mcp" in tokens and (
            Path(part).suffix.lower() in CONFIG_SUFFIXES
            or normalized.lstrip(".") in {"mcp", "mcp-config", "mcp-servers"}
        ):
            return True
        if Path(lower).suffix in SECRET_SUFFIXES:
            return True
    return False


def path_kind(path: Path) -> str:
    try:
        mode = path.lstat().st_mode
    except FileNotFoundError:
        return "missing"
    except OSError:
        return "unavailable"
    if stat.S_ISLNK(mode):
        return "symlink"
    if stat.S_ISDIR(mode):
        return "directory"
    if stat.S_ISREG(mode):
        return "file"
    return "other"


class Reader:
    def __init__(self, root: Path) -> None:
        self.root = root
        self.skipped: Counter[str] = Counter()
        self.read_paths: list[str] = []

    def checked(self, path: Path) -> bool:
        """Recuse nomes privados e qualquer ancestral symlink, antes de open/scandir."""
        try:
            relative = path.relative_to(self.root)
            if ".." in relative.parts or is_sensitive(relative):
                self.skipped["sensitive_or_traversal_path"] += 1
                return False
            current = self.root
            for part in relative.parts:
                current = current / part
                if stat.S_ISLNK(current.lstat().st_mode):
                    self.skipped["symlink_in_path"] += 1
                    return False
            resolved = path.resolve(strict=True)
            resolved_relative = resolved.relative_to(self.root)
            if is_sensitive(resolved_relative):
                self.skipped["sensitive_resolved_path"] += 1
                return False
            return True
        except (OSError, RuntimeError, ValueError):
            self.skipped["missing_unreadable_or_outside_root"] += 1
            return False

    def text(self, path: Path) -> str | None:
        if not self.checked(path):
            return None
        if path_kind(path) != "file":
            self.skipped["nonregular"] += 1
            return None
        try:
            if path.stat().st_size > MAX_BYTES:
                self.skipped["oversized"] += 1
                return None
            # Revalide todos os componentes imediatamente antes da abertura.
            if not self.checked(path):
                return None
            descriptor = os.open(path, os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0))
            with os.fdopen(descriptor, "rb") as handle:
                current = os.fstat(handle.fileno())
                if not stat.S_ISREG(current.st_mode) or current.st_size > MAX_BYTES:
                    self.skipped["oversized_or_nonregular"] += 1
                    return None
                data = handle.read(MAX_BYTES + 1)
            if len(data) > MAX_BYTES:
                self.skipped["oversized"] += 1
                return None
            content = data.decode("utf-8-sig")
        except (OSError, UnicodeError):
            self.skipped["unreadable_or_non_utf8"] += 1
            return None
        self.read_paths.append(path.relative_to(self.root).as_posix())
        return content

    def walk(self, relative: str) -> list[Path]:
        start = self.root / relative
        if not self.checked(start) or path_kind(start) != "directory":
            return []
        result: list[Path] = []
        visited = 0
        pending = [start]
        while pending:
            current = pending.pop()
            if not self.checked(current):
                continue
            try:
                with os.scandir(current) as entries:
                    for entry in entries:
                        if visited >= MAX_ENTRIES:
                            self.skipped["entry_limit_reached"] += 1
                            return sorted(result)
                        visited += 1  # Conte também diretórios, symlinks e nomes recusados.
                        candidate = current / entry.name
                        if not self.checked(candidate):
                            continue
                        kind = path_kind(candidate)
                        if kind == "directory":
                            pending.append(candidate)
                        elif kind == "file":
                            result.append(candidate)
                        else:
                            self.skipped["nonregular"] += 1
            except OSError:
                self.skipped["unreadable_directory"] += 1
        return sorted(result)


def scalar(value: str) -> str | list[str]:
    value = value.strip()
    if value.startswith("[") and value.endswith("]"):
        return [str(scalar(item)) for item in next(csv.reader([value[1:-1]], skipinitialspace=True)) if item.strip()]
    if len(value) >= 2 and value[0] == value[-1] == "'":
        return value[1:-1].replace("''", "'")
    if len(value) >= 2 and value[0] == value[-1] == '"':
        try:
            parsed = json.loads(value)
            return parsed if isinstance(parsed, str) else value
        except ValueError:
            return value[1:-1]
    return value


def frontmatter(text: str) -> dict[str, Any]:
    """Extraia escalares, blocos simples e listas; não interprete tags YAML."""
    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        return {"present": False, "fields": {}, "parser": "metadata_subset_not_yaml_validation"}
    end = next((i for i, line in enumerate(lines[1:], 1) if line.strip() in {"---", "..."}), None)
    if end is None:
        return {"present": True, "fields": {}, "parser": "metadata_subset_not_yaml_validation", "issue": "unclosed_frontmatter"}
    fields: dict[str, Any] = {}
    index = 1
    while index < end:
        match = re.match(r"^([A-Za-z][\w-]*):\s*(.*)$", lines[index])
        if not match:
            index += 1
            continue
        key, value = match.groups()
        index += 1
        continuation: list[str] = []
        while index < end and (not lines[index].strip() or lines[index].startswith((" ", "\t"))):
            continuation.append(lines[index])
            index += 1
        if key not in METADATA_KEYS:
            continue
        if value in {">", ">-", ">+", "|", "|-", "|+"}:
            separator = "\n" if value.startswith("|") else " "
            fields[key] = separator.join(line.strip() for line in continuation).strip()
        elif not value and continuation:
            items = [line.strip()[2:] for line in continuation if line.strip().startswith("- ")]
            if items:
                fields[key] = [scalar(item) for item in items]
        else:
            fields[key] = scalar(value)
    return {"present": True, "fields": {key: safe_metadata(value) for key, value in fields.items()}, "parser": "metadata_subset_not_yaml_validation"}


def git_head(root: Path) -> str | None:
    try:
        result = subprocess.run(
            ["git", "-C", str(root), "rev-parse", "--verify", "HEAD"],
            capture_output=True, text=True, timeout=5, check=False,
        )
    except (OSError, subprocess.TimeoutExpired):
        return None
    candidate = result.stdout.strip()
    return candidate if result.returncode == 0 and re.fullmatch(r"[0-9a-f]{40,64}", candidate) else None


def inventory(root: Path, summary: bool = False) -> dict[str, Any]:
    reader = Reader(root)
    locations = {path: path_kind(root / path) for path in (
        ".agents/agents", ".agents/skills", ".agents/rules", ".agents/workflows",
        ".gents", ".claude/skills", ".codex/skills", ".agent/skills",
        "docs", ".context", ".specify/memory", "graphify-out",
    )}
    agents: list[dict[str, Any]] = []
    skills: list[dict[str, Any]] = []
    for directory, target, predicate in (
        (".agents/agents", agents, lambda path: path.suffix.lower() == ".md"),
        (".agents/skills", skills, lambda path: path.name == "SKILL.md"),
    ):
        for path in reader.walk(directory):
            if predicate(path):
                content = reader.text(path)
                if content is not None:
                    target.append({"path": path.relative_to(root).as_posix(), **frontmatter(content)})
    documentation = {
        directory: [path.relative_to(root).as_posix() for path in reader.walk(directory) if path.suffix.lower() in DOC_SUFFIXES]
        for directory in ("docs", ".context", ".specify/memory")
    }
    rule_paths = [path.relative_to(root).as_posix() for path in reader.walk(".agents/rules") if path.suffix == ".md"]
    workflow_paths = [path.relative_to(root).as_posix() for path in reader.walk(".agents/workflows") if path.suffix == ".md"]
    package_text = reader.text(root / "package.json")
    package: dict[str, Any] = {}
    issues: list[str] = []
    if package_text is not None:
        try:
            parsed = json.loads(package_text)
            if isinstance(parsed, dict):
                package = parsed
            else:
                issues.append("package.json não contém objeto JSON.")
        except ValueError:
            issues.append("package.json contém JSON inválido.")
    raw_scripts = package.get("scripts", {})
    # Descoberta só precisa dos nomes. Nunca serialize os comandos arbitrários.
    scripts = {
        key: "[command omitted]" for key, value in raw_scripts.items()
        if isinstance(key, str) and isinstance(value, str)
        and re.fullmatch(r"[A-Za-z][A-Za-z0-9:_-]{0,127}", key)
        and not SENSITIVE_METADATA.search(key)
    } if isinstance(raw_scripts, dict) else {}
    quality_text = reader.text(root / ".context/QUALITY-GATES.md")
    expected_scripts = sorted(set(SCRIPT_PATTERN.findall(quality_text or "")) - PNPM_BUILTINS)
    missing_scripts = sorted(set(expected_scripts) - set(scripts))
    skill_names = Counter(str(item["fields"].get("name", "")) for item in skills if item["fields"].get("name"))
    if locations[".gents"] == "missing":
        issues.append(".gents ausente; utilize .agents quando confirmado pelo projeto.")
    if locations[".codex/skills"] == "file":
        issues.append(".codex/skills é arquivo regular; não é diretório instalável. Não sobrescreva sem plano de migração.")
    if missing_scripts:
        issues.append("QUALITY-GATES.md cita scripts ausentes: " + ", ".join(missing_scripts) + ". Registre NOT VERIFIED; não execute nomes presumidos.")
    counts = {
        "agents": len(agents), "skills": len(skills), "rules": len(rule_paths), "workflows": len(workflow_paths),
        "documentation": {key: len(value) for key, value in documentation.items()},
    }
    report: dict[str, Any] = {
        "schema_version": "1.0", "root": str(root), "head": git_head(root), "read_only": True,
        "scope": "árvore de trabalho local; sparse checkout pode omitir caminhos versionados",
        "metadata_parser": "subconjunto para descoberta; não validação YAML completa",
        "locations": locations, "counts": counts,
        "package": {
            "name": safe_metadata(package.get("name")),
            "packageManager": safe_metadata(package.get("packageManager")),
            "scripts": scripts, "script_names": sorted(scripts), "script_commands_included": False,
        },
        "quality_gate_scripts": {"source": ".context/QUALITY-GATES.md", "available_source": quality_text is not None, "mentioned": expected_scripts, "missing": missing_scripts},
        "duplicate_skill_names": {key: value for key, value in sorted(skill_names.items()) if value > 1},
        "issues": issues, "skipped": dict(sorted(reader.skipped.items())),
        "limits": {"max_file_bytes": MAX_BYTES, "max_entries_per_directory_tree": MAX_ENTRIES, "documentation_extensions": sorted(DOC_SUFFIXES), "symlinks": "não seguidos", "commands_executed": "somente git rev-parse --verify HEAD; nunca scripts package.json"},
    }
    if not summary:
        report.update({"agents": agents, "skills": skills, "documentation": documentation, "rules": rule_paths, "workflows": workflow_paths, "files_read": sorted(reader.read_paths)})
    return report


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, required=True, help="Raiz do checkout a inventariar.")
    parser.add_argument("--summary", action="store_true", help="Omita listas de arquivos e metadados individuais.")
    args = parser.parse_args()
    try:
        root = args.root.expanduser().resolve(strict=True)
        if not root.is_dir():
            raise ValueError("--root deve apontar para um diretório existente.")
        report = inventory(root, args.summary)
    except (OSError, RuntimeError, ValueError) as error:
        print(json.dumps({"error": str(error), "read_only": True}, ensure_ascii=False))
        return 2
    print(json.dumps(report, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
