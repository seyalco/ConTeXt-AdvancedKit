# ConTeXt AdvancedKit

[![CI](https://github.com/seyalco/ConTeXt-AdvancedKit/actions/workflows/ci.yml/badge.svg)](https://github.com/seyalco/ConTeXt-AdvancedKit/actions/workflows/ci.yml)
[![Docs](https://github.com/seyalco/ConTeXt-AdvancedKit/actions/workflows/pages.yml/badge.svg)](https://seyalco.github.io/ConTeXt-AdvancedKit/)
[![Latest Release](https://img.shields.io/github/v/release/seyalco/ConTeXt-AdvancedKit)](https://github.com/seyalco/ConTeXt-AdvancedKit/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Asset Ledger: git alp](https://img.shields.io/badge/Assets-git%20alp-4A993B.svg)](https://seyalco.github.io/Asset-Ledger-Protocol/)

📚 **Documentation Website:** **[seyalco.github.io/ConTeXt-AdvancedKit](https://seyalco.github.io/ConTeXt-AdvancedKit/)**

**Write once, publish in every language and format.**
**ConTeXt AdvancedKit** is a ready-to-use **ConTeXt LMTX** book & document starter kit for producing publication-grade **English (LTR)** and **Persian (RTL)** PDFs — complete with interactive Table of Contents, styled tables, numbered diagrams, equations, dual-column verse, BibTeX references, variable fonts, color emoji, and **[`git alp`](https://seyalco.github.io/Asset-Ledger-Protocol/)** binary asset ledgers.

![ConTeXt AdvancedKit — 4 compiled PDF editions: English & Persian, Screen & Print](docs/assets/preview-showcase.png)

> Want to inspect the real compiled PDFs before installing anything? Download **`ConTeXt-AdvancedKit-*-sample-pdfs.zip`** (or individual PDFs) directly from **[GitHub Releases](https://github.com/seyalco/ConTeXt-AdvancedKit/releases/latest)**.

---

## Why Use ConTeXt AdvancedKit?

- **Multilingual LTR & Persian RTL out of the box:** Proper Persian shaping, ZWNJ handling, bidirectional text (`\startLTR` / `\startRTL`), Persian page & theorem numerals (`۱، ۲، ۳`), and mirrored RTL/LTR cover layouts.
- **4 ready-made publishing editions from one project:** Compile `en-screen` (S4 dark), `en-printed` (A5 serif), `fa-screen` (S4 dark), and `fa-printed` (A5 print) — or mix any tags freely (e.g. Persian dark on A5).
- **Portable Variable Fonts & Color Emoji:** Bundled open-source variable fonts (*Vazirmatn*, *Parastoo*, *Alan Sans*, *Lora*) and *Twemoji* color emoji fallbacks load automatically with zero system font installation.
- **Zero-dependency Python builder & smart watcher:** One interactive script (`python3 build.py`) using only the Python standard library — rebuilds only affected outputs on save and preserves your last good PDF if an edit has an error.
- **Clean separation of writing & design:** Keep prose in `section/` and styling in `setups/`. Works seamlessly both from the terminal and with **[ConTeXt Studio](https://github.com/seyalco/ConTeXt-Studio)** (its companion visual studio & template editor).

---

## Quick Start (60 Seconds)

### Prerequisites
- **Python 3.10+** (standard library only — no `pip install` needed)
- **ConTeXt LMTX** (`context --version`)

### 1. Get the Starter Kit
Pick whichever way you prefer:
- **Download a ready-to-use ZIP:** Download `ConTeXt-AdvancedKit-*.zip` from **[GitHub Releases](https://github.com/seyalco/ConTeXt-AdvancedKit/releases/latest)** and extract it.
- **Create your own repo:** Click the green **Use this template** button at the top of this page.
- **Or clone via Git:**
  ```sh
  git clone https://github.com/seyalco/ConTeXt-AdvancedKit.git
  cd ConTeXt-AdvancedKit
  ```

### 2. Build Your PDFs
Run the interactive menu:

```sh
python3 build.py
```

Or build everything in one command:

```sh
python3 build.py --all
```

Your finished PDFs appear in **`outputs/`**:
- `outputs/advanced-en-screen.pdf` — English Dark Screen (S4)
- `outputs/advanced-en-printed.pdf` — English Print Book (A5)
- `outputs/advanced-fa-screen.pdf` — Persian RTL Dark Screen (S4)
- `outputs/advanced-fa-printed.pdf` — Persian RTL Print Book (A5)

Edit and auto-rebuild only what changed:

```sh
python3 build.py --target fa-screen --watch
```

---

## Where to Edit (At a Glance)

| Want to change… | Edit this folder |
| --- | --- |
| **Book chapters & text** | `section/en/` (English) · `section/fa/` (Persian) · `section/ContentLayout.ctx` (order) |
| **Cover title, author & date** | `setups/en/Lang-Vars.ctx` · `setups/fa/Lang-Vars.ctx` |
| **Colors (Screen / Print)** | `setups/screen/Theme.ctx` · `setups/printed/Theme.ctx` |
| **Paper size & fonts** | `setups/s4/`, `setups/a5/`, and `sources/FontCollection/` |
| **Targets & custom tags** | `project.json` |

---

## Technical Documentation & Website

Read the full interactive documentation at **[seyalco.github.io/ConTeXt-AdvancedKit](https://seyalco.github.io/ConTeXt-AdvancedKit/)** or browse the Markdown guides under **[`docs/`](docs/README.md)**:

- **[Architecture & Tag Resolution](docs/architecture.md)** — How shared folders, tag subfolders (`fa/`, `fa-printed/`, `a5/`), isolated `.build/` staging, and portable font loading work.
- **[Binary Assets with `git alp`](docs/asset-ledger-alp.md)** — Keep Git history fast and bloat-free by tracking third-party fonts, layered `.kra`/`.xcf` illustrations, and figures via cryptographic `SHA-256` ledgers in `design-log/`.
- **[CLI, Watch Mode & Automation](docs/cli-and-automation.md)** — Full `build.py` command flags (`--tags`, `--prepare`, `--list`, `--context`), manual debugging, and unit tests.
- **[Customization Guide](docs/customization.md)** — Adding new languages, color themes, paper sizes, variable fonts, symbols, and localized macro aliases.
- **[Migration Guide](docs/migration.md)** — Upgrading from earlier `Generate-*.py` scripts or `section-fa/` folder layouts.
- **[AI Contributor Skills](skills/SKILL.md)** — Shared and language-specific guidance (`skills/fa/`, `skills/en/`) for AI coding assistants.

---

## Companion Visual Studio

Prefer editing chapters in a rich visual editor with live PDF preview, template inspector, and MCP server? Check out **[ConTeXt Studio](https://github.com/seyalco/ConTeXt-Studio)** — built directly around ConTeXt AdvancedKit's modular project structure.

## License

Project code and templates are released under the **[MIT License](LICENSE)**. Bundled third-party fonts (*Vazirmatn*, *Parastoo*, *Alan Sans*, *Lora*, *Twemoji*) and icons retain their respective open-source licenses inside `sources/`; keep those license notices intact when redistributing.
