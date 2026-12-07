---
title: Migration Guide
description: Upgrade existing projects from older Generate-Outputs.py / section-fa/ layouts to the unified build.py architecture.
---

## Command & Folder Mapping

| Previous layout / command | Current layout / command |
| --- | --- |
| `Generate-Outputs.py` | `python3 build.py` or `python3 build.py --all` |
| `Generate-LoadPath.py` | `python3 build.py --prepare` |
| `tools/tag_project.py` | `build.py` (single zero-dependency script) |
| `skills/context-persian/` | Shared guidance in `skills/`; Persian guidance in `skills/fa/` |
| `section-fa/preface.ctx` | `section/fa/preface.ctx` |
| English chapters directly in `section/` | `section/en/` |
| `setups/FontsDef-fa-printed.ctx` | `setups/fa-printed/FontsDef.ctx` |
| `setups/Size-a5.ctx` | `setups/a5/Size.ctx` |
| `Outputs/` | `outputs/` |

## Important Typography Fixes Included in v1.x

- **Page & caption numbering:** `MasterLayout.ctx` uses `\userpagenumber` (so Persian builds render `۱، ۲، ۳`), and `setups/en/Lang-Vars.ctx` uses `numbers` instead of `arabic` (which selects Arabic abjad letters in ConTeXt).
- **Persian aliases (`setups/fa/To-Language.ctx`):** Fixed `\شروع‌چپ‌چین` (`\startLTR`), `\شروع‌قضیه` (removed stray `]`), and `\مصراع` (`\hemistich`).
- **Mirrored RTL covers & theorems:** `TitlePage.ctx` and `Setups.ctx` apply explicit `textdir` inside `\setlayer` and enumeration headings so Persian RTL titles and dual columns never scramble.
