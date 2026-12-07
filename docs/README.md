# ConTeXt AdvancedKit — Technical Documentation

Welcome to the technical reference for **ConTeXt AdvancedKit**.

If you just want to compile your first PDFs right away, start with the **[Quick Start in the main README](../README.md)**.

## Documentation Index

| Guide | What you will find |
| --- | --- |
| [**Architecture & Tag Resolution**](architecture.md) | Component-local tag folders, precedence & tie-breaking rules, isolated `.build/` staging, `PathList.ctx`, font loading, and symbol macros. |
| [**Binary Assets with `git alp`**](asset-ledger-alp.md) | Tracking third-party fonts, diagrams, and layered artwork via cryptographic `SHA-256` ledgers in `design-log/` with zero Git LFS bloat. |
| [**CLI, Watch Mode & Automation**](cli-and-automation.md) | Complete reference for `build.py` flags (`--all`, `--target`, `--tags`, `--watch`, `--prepare`, `--list`), manual compilation, and CI/CD pipelines. |
| [**Customization Guide**](customization.md) | How to add new languages, color themes, paper sizes, variable fonts, color emoji fallbacks, and localized TeX macro aliases. |
| [**Migration Guide**](migration.md) | Upgrading projects from older `Generate-Outputs.py` / `Generate-LoadPath.py` and `section-fa/` layouts. |

## AI Contributor Skills

Repository-local guidance for AI coding agents lives under [`skills/`](../skills/):

- [`skills/SKILL.md`](../skills/SKILL.md) — Shared build, staging, and verification rules
- [`skills/fa/SKILL.md`](../skills/fa/SKILL.md) — Persian RTL shaping, bidi, variable fonts, and smoke-test tooling
- [`skills/en/SKILL.md`](../skills/en/SKILL.md) — English typography guidance
