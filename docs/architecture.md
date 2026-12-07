# Architecture & Tag Resolution

ConTeXt AdvancedKit separates **shared structure** from **variant differences** using component-local tag folders resolved by `build.py` before ConTeXt LMTX ever runs.

## Repository Layout

| Path | Role |
| --- | --- |
| `build.py` | Single Python 3.10+ entry point (standard library only): interactive menu, tag resolver, isolated stager, compiler wrapper, and incremental file watcher. |
| `project.json` | Declares `project` name, `components`, `tag_categories`, and named `targets`. |
| `main.ctx` | Shared ConTeXt entry point defining the exact load order (`PathList.ctx` -> fonts -> theme -> variables -> direction -> symbols -> setups -> layout -> aliases -> cover -> content). |
| `section/` | Shared chapter order (`ContentLayout.ctx`) plus explicit language subfolders (`en/`, `fa/`). |
| `setups/` | Shared layout (`MasterLayout.ctx`), cover (`TitlePage.ctx`), macros (`Setups.ctx`), emoji fallbacks (`FallbacksDef.ctx`), and variant subfolders (`en/`, `fa/`, `en-printed/`, `fa-printed/`, `screen/`, `printed/`, `s4/`, `a5/`). |
| `sources/` | Portable fonts (`FontCollection/`), images (`Images/`), vector symbols (`Symbols/`), and bibliography starter (`Bibliography/`). |
| `outputs/` | Final compiled PDFs (git-ignored except `.gitkeep`). |
| `.build/<target>/` | Isolated staged build workspace, generated `PathList.ctx`, `selection.json`, and `compile.log` (git-ignored). |
| `skills/` | Contributor and AI agent guides (deliberately excluded from TeX staging). |
| `tests/` | Automated Python `unittest` regression suite protecting tag resolution, isolation, and watcher behavior. |

## Core Design Principles

1. **Shared files live directly in the parent component folder.** Only variant-specific overrides go into tag subfolders. There is no redundant `common/` layer.
2. **Every language is explicit.** English lives in `en/` and Persian lives in `fa/` — English is never an implicit default that could accidentally leak into a Persian build.
3. **Each component owns its own conditions.** `section/fa/` controls Persian prose, `setups/fa/` controls Persian typography/direction/variables, and `sources/FontCollection/fa/` holds Persian fonts. Conditions in one component never leak into neighboring components.

## Tag Folder Resolution Rules

| Physical path | Logical staged path | Active condition |
| --- | --- | --- |
| `section/intro.ctx` | `section/intro.ctx` | Shared fallback (always matches) |
| `section/en/intro.ctx` | `section/intro.ctx` | `en` |
| `section/fa/intro.ctx` | `section/intro.ctx` | `fa` |
| `setups/fa/FontsDef.ctx` | `setups/FontsDef.ctx` | `fa` |
| `setups/fa-printed/FontsDef.ctx` | `setups/FontsDef.ctx` | `fa` **AND** `printed` |
| `setups/a5/Size.ctx` | `setups/Size.ctx` | `a5` |
| `sources/Images/fa/map.svg` | `sources/Images/map.svg` | `fa` |

### Rules Enforced by `build.py`

- **Subdirectory names only:** Only complete subdirectory segments whose `-`-separated tokens are all registered tags in `project.json` act as conditions. Filenames remain literal (`intro-fa.ctx` is a literal filename, not a `fa` condition).
- **All-match & specificity wins:** A file is eligible only if all its condition tags are active. Among eligible versions of the same logical path, the version with the **most distinct tags** wins.
- **Ambiguity is an explicit error:** If two matching versions tie for the highest tag count (for example, `fa/intro.ctx` and `a5/intro.ctx` are both present when building `fa,a5`), `build.py` stops with an `Ambiguous` error until you add `fa-a5/intro.ctx` to resolve the tie.
- **Nested vs. combined folders:** `setups/fa/printed/FontsDef.ctx` and `setups/fa-printed/FontsDef.ctx` have identical rank (`{fa, printed}`). Keep one form (shallow `fa-printed/` is recommended).
- **Duplicate TeX basename guard:** Because ConTeXt resolves `\input{file.ctx}` and fonts across `\usepath`, `build.py` checks for duplicate logical basenames before staging.

## Isolated Staging & Font Loading

Before compiling a target, `build.py` stages **only the winning files** into `.build/<target>/` under their clean logical paths:

- Generates `PathList.ctx` with `\usepath[...]` and `\setupexternalfigures[directory={...}]`.
- Writes `selection.json` recording the exact physical source of every staged file.
- Copies `project.json` so `sources/FontCollection/FontsLoader.ctx` locates the staged root reliably across Linux, macOS, and Windows and registers every font folder into `OSFONTDIR` without requiring system-wide font installation.
- Compiles inside `.build/<target>/` and atomically replaces `outputs/<project>-<target>.pdf` only when compilation succeeds — a broken edit never clobbers your last good PDF.
