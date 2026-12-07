# Migration Guide

If you are upgrading an existing document from an older version of ConTeXt AdvancedKit, use the mapping below.

## Command & Folder Mapping

| Previous layout / command | Current layout / command |
| --- | --- |
| `Generate-Outputs.py` | `python3 build.py` or `python3 build.py --all` |
| `Generate-LoadPath.py` | `python3 build.py --prepare` |
| `tools/tag_project.py` | `build.py` (merged into one single-file script) |
| `skills/context-persian/` | Shared guidance in `skills/`; Persian guidance in `skills/fa/` |
| `section-fa/preface.ctx` | `section/fa/preface.ctx` |
| English chapters directly in `section/` | `section/en/` |
| `setups/FontsDef-fa-printed.ctx` | `setups/fa-printed/FontsDef.ctx` |
| `setups/Size-a5.ctx` | `setups/a5/Size.ctx` |
| `Outputs/` | `outputs/` (existing PDFs in `Outputs/` are never deleted) |

## Migration Notes

- **Legacy sibling folders:** If `build.py` detects old folders such as `section-fa/` or `setups-a5/`, it stops with an actionable error telling you the exact target path (`section/fa/`, `setups/a5/`).
- **Filename suffixes:** Suffixes like `intro-fa.ctx` are no longer treated as tag conditions; move them into a tag subfolder (`fa/intro.ctx`).
- **Page numbers & theorem numbers:** In ConTeXt LMTX, Western digits use `numberconversion=numbers` (not `arabic`, which selects Arabic abjad letters), and footers use `\userpagenumber` so `persiandecimals` applies to Persian builds.
- **Staging folder:** `.build/` is fully regenerated on demand and safe to delete at any time.
