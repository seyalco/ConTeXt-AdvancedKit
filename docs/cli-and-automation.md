# CLI, Watch Mode & Automation

Running `python3 build.py` with no arguments opens the interactive menu. Passing flags bypasses the menu for terminals, editors, and CI pipelines.

## Command Reference

```sh
# Build all configured targets in project.json
python3 build.py --all

# Build one or more specific targets
python3 build.py --target fa-screen
python3 build.py --target en-screen --target fa-printed

# Build an ad-hoc tag combination (e.g. Persian dark screen theme on A5 paper)
python3 build.py --tags fa,screen,a5

# Incremental watch mode (rebuilds only targets affected by your edits; Ctrl+C stops)
python3 build.py --target fa-printed --watch
python3 build.py --all --watch --interval 1

# Prepare .build/<target>/ and PathList.ctx without running ConTeXt
python3 build.py --target fa-screen --prepare

# Dry-run: inspect physical -> logical file resolution without writing anything
python3 build.py --target fa-screen --list

# Specify a custom ConTeXt executable outside PATH
python3 build.py --all --context /path/to/context

# Build another AdvancedKit project directory
python3 build.py --root /path/to/other-project --all

# Print all options
python3 build.py --help
```

## Outputs & Build Logs

Each compiled target produces:

| File | Description |
| --- | --- |
| `outputs/advanced-<target>.pdf` | Final PDF (atomically updated on success only). |
| `.build/<target>/compile.log` | Full ConTeXt LMTX stdout/stderr log. |
| `.build/<target>/selection.json` | Exact mapping of every logical path to its physical source file. |
| `.build/<target>/PathList.ctx` | Auto-generated `\usepath` and `\setupexternalfigures` directives. |

## Manual Compilation

Never compile the root `main.ctx` directly (doing so exposes conflicting language/theme variants simultaneously). To debug a build manually with `context`:

```sh
python3 build.py --target fa-screen --prepare
cd .build/fa-screen
context --nonstopmode --batchmode main.ctx
```

## Incremental Watcher Behavior

`--watch` computes a content + path SHA-256 fingerprint for each selected target's resolved files:

- Editing `section/fa/preface.ctx` rebuilds only Persian targets; English targets stay untouched.
- Editing shared files (`setups/MasterLayout.ctx`, `section/ContentLayout.ctx`) rebuilds every watched target.
- Adding, renaming, or deleting tag variants is detected automatically.
- Fixing a broken file after a failed build immediately triggers a fresh compile while keeping your last working PDF safe in `outputs/`.

## Developer Unit Tests

Run the regression suite (no ConTeXt installation required):

```sh
python3 -m unittest discover -s tests -v
```

Unit tests cover tag selection, tie detection, staging isolation, fingerprinting, watcher targeting, and CLI argument handling. Always follow unit tests with a real `python3 build.py --all` build and visual PDF check when modifying `.ctx` typography files.
