---
title: Tag Folders & Architecture
description: How ConTeXt AdvancedKit resolves shared files, component-local tag subfolders, isolated staging, and portable variable fonts.
---

ConTeXt AdvancedKit separates **shared structure** from **variant differences** using component-local tag folders resolved by `build.py` before ConTeXt LMTX runs.

## Repository Map

| Path | Responsibility |
| --- | --- |
| `build.py` | Interactive menu, tag resolver, isolated stager, compiler wrapper, and incremental file watcher. |
| `project.json` | Declares `project` name, `components`, `tag_categories`, and named `targets`. |
| `main.ctx` | Shared ConTeXt entry point defining exact load order (`PathList.ctx` → fonts → theme → variables → direction → symbols → bibliography → setups → layout → aliases → cover → content). |
| `section/` | Shared chapter order (`ContentLayout.ctx`) plus explicit `en/` and `fa/` chapter folders. |
| `setups/` | Shared layout, cover, macros, fallbacks, plus tag subfolders (`en/`, `fa/`, `en-printed/`, `fa-printed/`, `screen/`, `printed/`, `s4/`, `a5/`). |
| `sources/` | Portable fonts (`FontCollection/`), figures (`Images/`), vector symbols (`Symbols/`), and BibTeX database (`Bibliography/`). |
| `design-log/` | Plain-text Asset Ledger Protocol (`git alp`) ledgers recording `SHA-256` checksums and provenance of binary assets. |
| `outputs/` | Final compiled PDFs (git-ignored). |
| `.build/<target>/` | Isolated staging tree, generated `PathList.ctx`, `selection.json`, and `compile.log`. |

## Tag Resolution Precedence

| Physical source | Staged logical path | Condition |
| --- | --- | --- |
| `section/intro.ctx` | `section/intro.ctx` | Shared fallback |
| `section/en/intro.ctx` | `section/intro.ctx` | `en` |
| `section/fa/intro.ctx` | `section/intro.ctx` | `fa` |
| `setups/fa/FontsDef.ctx` | `setups/FontsDef.ctx` | `fa` |
| `setups/fa-printed/FontsDef.ctx` | `setups/FontsDef.ctx` | `fa` **AND** `printed` |
| `setups/a5/Size.ctx` | `setups/Size.ctx` | `a5` |

### Key Guarantees

1. **No implicit language leakage:** Both `en/` and `fa/` are explicit — English files never silently leak into Persian builds.
2. **Highest specificity wins:** All tags on a subfolder must be active; the eligible version with the most distinct tags wins.
3. **Ambiguity fails loudly:** Equal highest ranks (e.g. `fa/intro.ctx` and `a5/intro.ctx` matching `fa,a5`) raise an actionable `Ambiguous` error until disambiguated with `fa-a5/intro.ctx`.
4. **Isolated staging:** Only winning files are copied into `.build/<target>/`, preventing TeX from ever accidentally reading another edition's files.
5. **Portable font loading:** `sources/FontCollection/FontsLoader.ctx` finds `project.json` upward (across Linux, macOS, and Windows) and registers every font folder into `OSFONTDIR` automatically.
