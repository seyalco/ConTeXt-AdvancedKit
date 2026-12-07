---
title: Quick Start (60 Seconds)
description: Download ConTeXt AdvancedKit, compile all 4 English & Persian PDF editions, and preview sample PDFs immediately.
---

## Prerequisites

- **Python 3.10+** (standard library only — zero `pip install` needed)
- **ConTeXt LMTX** (`context --version`)
- *(Optional)* **[`git alp`](https://seyalco.github.io/Asset-Ledger-Protocol/)** for syncing or versioning third-party binary assets (fonts, layered artwork, figures)

---

## Step 1 — Get the Starter Kit

Choose whichever option fits your workflow:

1. **Download from GitHub Releases:** Grab `ConTeXt-AdvancedKit-v*.zip` (and `ConTeXt-AdvancedKit-v*-sample-pdfs.zip` if you want to inspect the compiled PDFs first) from **[GitHub Releases](https://github.com/seyalco/ConTeXt-AdvancedKit/releases/latest)**.
2. **Use as a GitHub Template:** Click **Use this template** on [`seyalco/ConTeXt-AdvancedKit`](https://github.com/seyalco/ConTeXt-AdvancedKit).
3. **Clone directly:**
   ```bash
   git clone https://github.com/seyalco/ConTeXt-AdvancedKit.git
   cd ConTeXt-AdvancedKit
   ```

---

## Step 2 — Build All 4 Sample PDFs

Launch the interactive build menu:

```bash
python3 build.py
```

Or compile all four configured editions in one command:

```bash
python3 build.py --all
```

Finished PDFs are written atomically to **`outputs/`**:

| Output File | Edition | Paper | Typeface |
| --- | --- | --- | --- |
| `outputs/advanced-en-screen.pdf` | English LTR · Dark Screen | S4 | Alan Sans |
| `outputs/advanced-en-printed.pdf` | English LTR · Print Book | A5 | Lora Serif |
| `outputs/advanced-fa-screen.pdf` | Persian RTL · Dark Screen | S4 | Vazirmatn |
| `outputs/advanced-fa-printed.pdf` | Persian RTL · Print Book | A5 | Parastoo |

If ConTeXt is outside your `PATH`, pass `--context /path/to/context`.

---

## Step 3 — Edit & Watch Live

Edit any chapter under `section/en/` or `section/fa/`, then run:

```bash
python3 build.py --target fa-printed --watch
```

Only targets affected by your change recompile automatically; if a typo causes a TeX error, your previous working PDF in `outputs/` stays untouched.

---

## Visual Companion: ConTeXt Studio

Prefer writing in a visual studio with live side-by-side PDF preview, template inspector, and MCP server? **[ConTeXt Studio](https://seyalco.github.io/ConTeXt-Studio/)** exports and edits projects using AdvancedKit's exact modular structure.
