---
title: CLI, Watch Mode & Automated Releases
description: Complete build.py CLI reference, incremental watch mode, unit tests, and automated GitHub Release artifacts.
---

## `build.py` Command Reference

Running `python3 build.py` with no flags opens the interactive menu. Use flags for terminal workflows, editors, and CI:

```bash
# Build all configured targets in project.json
python3 build.py --all

# Build specific targets
python3 build.py --target fa-screen
python3 build.py --target en-screen --target fa-printed

# Build custom ad-hoc tag combinations (e.g. Persian dark on A5)
python3 build.py --tags fa,screen,a5

# Watch mode: incrementally rebuild only affected targets (Ctrl+C stops)
python3 build.py --target fa-printed --watch
python3 build.py --all --watch --interval 1

# Stage .build/<target>/ and PathList.ctx without running ConTeXt
python3 build.py --target fa-screen --prepare

# Dry-run: print physical -> logical file resolution without writing files
python3 build.py --target fa-screen --list

# Use a ConTeXt binary outside PATH
python3 build.py --all --context /path/to/context
```

## Manual Debugging Inside `.build/`

Never compile the root `main.ctx` directly. To debug a single edition manually:

```bash
python3 build.py --target fa-printed --prepare
cd .build/fa-printed
context --nonstopmode --batchmode main.ctx
```

## Unit Tests

Run the regression test suite (no ConTeXt installation required):

```bash
python3 -m unittest discover -s tests -v
```

## Automated CI & GitHub Releases

Every push to `main` runs:

1. **CI (`.github/workflows/ci.yml`):** Executes all Python unit tests, installs cached ConTeXt LMTX, compiles all 4 PDF editions (`en-screen`, `en-printed`, `fa-screen`, `fa-printed`), checks every `compile.log` for missing glyphs or fatal TeX errors, and uploads compiled PDFs.
2. **Release (`.github/workflows/release.yml`):** Automatically bumps semantic versions and publishes:
   - `ConTeXt-AdvancedKit-vX.Y.Z.zip` & `.tar.gz` — clean ready-to-use starter kit
   - `ConTeXt-AdvancedKit-vX.Y.Z-sample-pdfs.zip` — all 4 compiled sample PDFs bundled in one ZIP
   - Individual `advanced-*.pdf` files for direct one-click preview
   - `checksums.txt` — SHA-256 verification checksums
3. **ALP Pipeline (`.github/workflows/alp-pipeline.yml`):** Validates `design-log/**/*.log` ledgers and `SHA-256` checksums on every binary asset update.
4. **Docs Pages (`.github/workflows/pages.yml`):** Automatically builds and deploys this Astro Starlight documentation website to GitHub Pages.
