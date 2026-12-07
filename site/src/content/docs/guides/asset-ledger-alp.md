---
title: Managing Binary Assets with git alp
description: Why and how ConTeXt AdvancedKit integrates the Asset Ledger Protocol (git alp) for third-party fonts, layered artwork, and figures without Git LFS bloat.
---

Technical books and illustrated publications quickly accumulate heavy binary files: third-party variable fonts (`.ttf`/`.otf`), layered `.kra`/`.xcf`/`.psd` artwork, high-resolution diagrams, and photographs.

**ConTeXt AdvancedKit** integrates the **[Asset Ledger Protocol (`git alp`)](https://seyalco.github.io/Asset-Ledger-Protocol/)** — originally created specifically for authoring structured ConTeXt books in Git — so your repository stays fast, auditable, and free of Git LFS costs.

---

## Why Use `git alp` Instead of Committing Heavy Binaries or Git LFS?

| Challenge | Ordinary Git / Git LFS | ConTeXt AdvancedKit + `git alp` |
| --- | --- | --- |
| **Git repo size** | Multi-hundred-MB history forever; slow clones | Only tiny human-readable `.log` ledgers in `design-log/` |
| **Hosting & bandwidth cost** | Paid Git LFS quotas & host lock-in | Zero Git storage cost; pair Dropbox (raw files) + any S3/R2/MinIO (exports) |
| **Supply-chain security** | Trusting mutable cloud links | **Mandatory `SHA-256` verification** on every `fetch` & `sync` (auto-delete on mismatch) |
| **Designer credit** | Lost in shared cloud folders | Permanent `[VERSION: N]` ledger with `@author`, `DATE`, `NOTE`, and `LAST_APPROVER` |
| **Pruning old versions** | Can corrupt Git LFS checkouts | Pruning old cloud backups never breaks Git history |

---

## Pre-Configured ALP Files in ConTeXt AdvancedKit

This repository ships ready for `git alp` out of the box:

- **`.alpconfig`** — Team configuration (`DESIGN_LOG_DIR=design-log`, `MAX_BACKUPS=3`, `ALLOWED_ACTORS`, cloud remote paths; zero secrets).
- **`design-log/**/*.log`** — Real v1.0 ALP ledgers tracking all bundled variable fonts, Twemoji color emoji, and PNG figures with their exact `SHA-256` digests.
- **`.gitignore`** — Ignores TeX `.log` files while explicitly un-ignoring `!design-log/**/*.log` and ignoring `Downloaded_Assets/`.
- **`.github/workflows/alp-pipeline.yml`** — Validates ledger syntax, path-traversal safety, and `SHA-256` digests on every PR/push, and activates automated cloud vaulting once you add your repository Secrets (`DROPBOX_TOKEN`, `S3_ACCESS_KEY`, `S3_SECRET_KEY`, `S3_ENDPOINT`).

---

## Step-by-Step Guide: Using `git alp`

### 1. Install `git alp`

Follow the **[Official ALP Installation Guide](https://seyalco.github.io/Asset-Ledger-Protocol/)** or install directly from **[Asset-Ledger-Protocol Releases](https://github.com/seyalco/Asset-Ledger-Protocol/releases/latest)** (Linux/macOS CLI, Windows PowerShell, or double-click Desktop GUI installer).

### 2. Inspect & Verify Tracked Assets Immediately (No Cloud Needed)

Inside your `ConTeXt-AdvancedKit` directory:

```bash
# Catalog every tracked font & figure in design-log/
git alp list

# View latest versions, authors, approvers & changelog notes
git alp status

# Verify local SHA-256 checksums and hydrate any missing exports
git alp sync
```

You can also browse every asset visually in your browser using ALP's built-in local studio:

```bash
git alp gui
```

### 3. Connect Your Team's Cloud Storage

```bash
git alp auth
```

Choose **Dropbox** (browser OAuth), **S3-Compatible** (Cloudflare R2, AWS S3, MinIO), or an existing `rclone` remote. Credentials stay strictly outside Git in `~/.alp/config` (`chmod 600`).

### 4. Daily Designer & Illustrator Workflow

```bash
# 1. Fetch a raw editable illustration into Downloaded_Assets/ (SHA-256 verified)
git alp fetch diagram1

# 2. After editing & exporting PNG, hash + upload + append [VERSION: N]
git alp push sources/Images/diagram1.svg sources/Images/diagram1.png

# 3. Commit ONLY the tiny .log ledger and open a Pull Request
git add design-log/sources/Images/diagram1.svg.log
git commit -m "assets: refine pipeline diagram typography (v2)"
```

### 5. Offloading Heavy Binary Folders in Production Books

To keep the starter kit immediately compilable on first clone, the small sample fonts and diagrams stay committed in `sources/`. When your real book adds heavy plates or large third-party font packs:

1. Add the heavy export folder (for example, `sources/Images/plates/`) to `.gitignore`.
2. Track every asset via `git alp push` so only `design-log/**/*.log` lives in Git.
3. Run `git alp sync` before `python3 build.py --all` (locally and in CI) to hydrate cryptographically verified binaries on demand!
