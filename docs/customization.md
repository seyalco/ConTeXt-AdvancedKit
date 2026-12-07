# Customization Guide

ConTeXt AdvancedKit is built to be extended purely by adding folders and entries in `project.json` — no edits to `build.py` are required.

## 1. Adding a Chapter

- **Shared chapter across all languages:** create `section/chapter2.ctx`.
- **Language-specific chapter:** create `section/en/chapter2.ctx` and `section/fa/chapter2.ctx`.
- Register it in `section/ContentLayout.ctx`:
  ```tex
  \input{preface.ctx}
  \input{section1.ctx}
  \input{chapter2.ctx}
  \input{conclusion.ctx}
  ```

## 2. Adding a New Language (e.g. Arabic `ar` or German `de`)

1. Register the tag under `tag_categories.language` and add targets in `project.json`:
   ```json
   "language": ["en", "fa", "de"]
   ```
2. Create `section/de/` with your chapters (`preface.ctx`, `section1.ctx`, `conclusion.ctx`).
3. Create `setups/de/` with:
   - `Direction.ctx` (`l2r` or `r2l`, cover anchors, `textdir`)
   - `Lang-Vars.ctx` (title page metadata, header/footer text, `language`, `page_number` conversion — note: use `numbers` for `1, 2, 3`, `persiandecimals` for `۱, ۲, ۳`, and `arabicdecimals` for Eastern Arabic digits; in ConTeXt `arabic` means abjad letters!)
   - `FontsDef.ctx` (and optional `setups/de-printed/FontsDef.ctx`)
   - `To-Language.ctx` (optional localized command aliases)
4. Place bundled font files (with their licenses) under `sources/FontCollection/de/`.

## 3. Adding a Theme or Paper Size

- **New theme (e.g. `sepia`):** Add `"sepia"` to `tag_categories.theme` in `project.json` and create `setups/sepia/Theme.ctx` defining the same color names (`ColBackground`, `ColMaintext`, `ColHeader`, `ColFooter`, `ColImportant`, `ColHashtag`, `ColItemizeHorizontal`, `MainTitleText`, `MainTitleStart`, `MainTitleEnd`).
- **New paper size (e.g. `a4`):** Add `"a4"` to `tag_categories.size` in `project.json` and create `setups/a4/Size.ctx` setting `size:paper`, `size:horizontal-itemize`, and `size:poem`.

## 4. Customizing Variable Fonts & Color Emoji

- `sources/FontCollection/FontsLoader.ctx` automatically scans every subdirectory of `sources/FontCollection/` at compile time.
- OpenType feature sets live in `sources/FontCollection/FontFeatures.ctx` (`EmojiUse`, `FarsiVazirmatn`, `FarsiParstoo`, `EnglishLora`).
- Emoji fallback ranges live in `setups/FallbacksDef.ctx` using `m-Twemoji.Mozilla.ttf*EmojiUse`. Keep emoji in normal Unicode text in your chapters.
- Preserve all third-party font licenses alongside font files when redistributing.

## 5. Adding Custom Vector Symbols

1. Place colored or monochrome SVG icons in `sources/Symbols/colored_symbols/` or `sources/Symbols/uncolored_svg/`.
2. Update `sources/Symbols/set_symbol_vars.ctx` and `sources/Symbols/set_symbol_map.ctx` (helper scripts `set_symbol_vars.py`, `set_symbol_map.py`, and `tex_safe_renamer.py` are included in `sources/Symbols/`).
3. Insert symbols inline with `\symbol[Group:name]` or with automatic kerning via `\ms{Group:name}`.

## 6. Adding New Component Folders

To add a top-level component (such as `writing` or `appendices`), add its directory name to `components` in `project.json`. It immediately inherits the exact same shared-parent + tag-subfolder resolution rules.
