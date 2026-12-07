---
title: Customization Guide
description: Add chapters, new languages, color themes, paper sizes, variable fonts, color emoji, and custom vector symbols.
---

Extending ConTeXt AdvancedKit requires **zero changes to `build.py`** — everything is driven by folders and `project.json`.

## Adding a Chapter

- **Shared chapter:** create `section/chapter4.ctx`.
- **Translated chapter:** create `section/en/chapter4.ctx` and `section/fa/chapter4.ctx`.
- Add `\input{chapter4.ctx}` to `section/ContentLayout.ctx`.

## Adding a Language (e.g., Arabic `ar` or German `de`)

1. Register the tag under `tag_categories.language` and add targets in `project.json`.
2. Create `section/<lang>/` with your chapter files.
3. Create `setups/<lang>/` containing:
   - `Direction.ctx` (`l2r` or `r2l`, `textdir`, cover anchor coordinates)
   - `Lang-Vars.ctx` (cover metadata, header/footer labels, `language`, `page_number` — use `numbers` for Western `1, 2, 3`, `persiandecimals` for `۱, ۲, ۳`, and `arabicdecimals` for Eastern Arabic digits; in ConTeXt `arabic` selects Arabic abjad letters!)
   - `FontsDef.ctx` (and optional `setups/<lang>-printed/FontsDef.ctx`)
   - `To-Language.ctx` (optional localized TeX command aliases)
4. Place fonts and their licenses inside `sources/FontCollection/<lang>/` and track them with `git alp`.

## Adding Themes & Paper Sizes

- **New color theme:** Add the tag under `tag_categories.theme` in `project.json` and create `setups/<theme>/Theme.ctx` defining `ColBackground`, `ColMaintext`, `ColHeader`, `ColFooter`, `ColImportant`, `ColHashtag`, `ColItemizeHorizontal`, `ColCardBg`, `ColCardBorder`, `ColTableHeader`, `MainTitleText`, `MainTitleStart`, and `MainTitleEnd`.
- **New paper size:** Add the tag under `tag_categories.size` and create `setups/<size>/Size.ctx` setting `size:paper`, `size:horizontal-itemize`, and `size:poem`.

## Variable Fonts, Color Emoji & Vector Symbols

- **Font features:** Defined centrally in `sources/FontCollection/FontFeatures.ctx` (`EmojiUse`, `FarsiVazirmatn`, `FarsiParstoo`, `EnglishLora`).
- **Color emoji:** Configured in `setups/FallbacksDef.ctx` via `m-Twemoji.Mozilla.ttf*EmojiUse`. Keep emoji as normal Unicode text in your chapters.
- **Vector symbols:** Add SVGs under `sources/Symbols/` and reference them inline with `\symbol[Group:name]` or `\ms{Group:name}`.
- **Bibliography:** Add BibTeX entries (`@book`, `@article`, `@manual`, `@misc`) to `sources/Bibliography/refs.bib` and cite them with `\cite[key]`.
