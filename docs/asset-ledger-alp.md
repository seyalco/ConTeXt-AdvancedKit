# Managing Binary Assets with `git alp` (Asset Ledger Protocol)

ConTeXt books frequently combine lightweight plain-text `.ctx` chapters with heavy third-party or design binaries: variable font families (`.ttf`/`.otf`), layered illustrations (`.kra`, `.xcf`, `.psd`), high-resolution figures (`.png`), and diagrams.

**ConTeXt AdvancedKit** adopts the **[Asset Ledger Protocol (`git alp`)](https://seyalco.github.io/Asset-Ledger-Protocol/)** to keep your Git history fast, auditable, and free of Git LFS bloat.

## Why Use `git alp` in a ConTeXt Book?

1. **Lightweight Git History:** Heavy editable sources (`.kra`, `.xcf`, `.blend`) and large asset packs stay in affordable or free external storage (Dropbox / S3 / R2 / MinIO via `rclone`), while Git tracks only tiny plain-text ledgers under `design-log/`.
2. **Cryptographic Supply-Chain Integrity:** Every ledger records exact `SHA-256` checksums (`RAW_SHA256` and `EXPORT_SHA256`). `git alp sync` and `git alp fetch` verify every file before accepting it and immediately delete tampered downloads.
3. **Verifiable Designer Proof of Work:** Every `[VERSION: N]` block records the contributor's `@handle`, UTC timestamp, changelog note, and approver — giving illustrators and type designers permanent GitHub credit through normal Pull Requests.
4. **Zero Git LFS Lock-In:** Deleting old binary revisions from cloud storage never corrupts your Git history, and migrating hosts requires only a standard `git push`.

## What Is Already Configured in This Repository

- **[`.alpconfig`](../.alpconfig)** — Shared project configuration (`DESIGN_LOG_DIR=design-log`, `MAX_BACKUPS=3`, `ALLOWED_ACTORS`, cloud remote templates).
- **[`design-log/`](../design-log/)** — Spec-compliant v1.0 `.log` ledgers tracking the bundled variable fonts, Twemoji color emoji font, and figure assets with their real `SHA-256` digests.
- **[`.github/workflows/alp-pipeline.yml`](../.github/workflows/alp-pipeline.yml)** — Automatically validates every modified `.log` file (path traversal safety + `SHA-256` verification) on push/PR and prepares central vaulting once you add repository secrets (`DROPBOX_TOKEN`, `S3_ACCESS_KEY`, `S3_SECRET_KEY`, `S3_ENDPOINT`).

## Everyday Commands

Install `git alp` from **[Asset Ledger Protocol Releases](https://github.com/seyalco/Asset-Ledger-Protocol/releases/latest)**, then run:

```bash
# List every tracked binary asset in design-log/
git alp list

# Inspect latest versions, authors, approvers & notes
git alp status

# Verify local exports against SHA-256 and hydrate any missing exports
git alp sync

# Connect Dropbox or S3-compatible storage (interactive wizard)
git alp auth

# Designers: fetch a raw editable file into Downloaded_Assets/ (SHA-256 verified)
git alp fetch diagram1

# Designers: push a new version of a raw file + lightweight PNG export
git alp push sources/Images/diagram1.svg sources/Images/diagram1.png

# Visual Web GUI for browsing assets & ledgers locally
git alp gui
```

## Scaling to Heavy Books (Offloading Binaries from Git)

The starter kit keeps its small sample fonts and figures checked into `sources/` so new users can clone and run `python3 build.py --all` immediately with zero cloud setup. When your real book grows with heavy illustrations or multi-megabyte font packs:

1. Connect storage with `git alp auth` and configure `RAW_REMOTE` / `EXPORT_REMOTE` in `.alpconfig`.
2. Add your heavy exported folder (e.g. `sources/Images/plates/`) to `.gitignore`.
3. Push assets with `git alp push <raw-file> <export-file>` and commit only `design-log/**/*.log`.
4. Add `git alp sync` before `python3 build.py --all` in CI so every build deterministically hydrates verified binaries!
