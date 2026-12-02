# ARD-001 — Module headers are the docs; the docs are generated and gated

2026-12-01 · Operations Manager (Claude), direction from Mike · status: **proposed** (branch `dev`)

## Context

Mike, 2026-12-01: apply the module-header standard first adopted in r2-backup-atlas (its ARD-007) to this repo. The
standard comes from Tim Peters' `doctest` (Python, 2001): documentation that a machine checks cannot silently go stale.

Measured at `aea2588` (`main`): 425 code files in scope (Rust in `src-tauri/`; TS/TSX/JS in `app/`, `store/` and
the root config files). None had a real module header. 13 began with a section comment such as `// Column
configurations`, 407 had nothing, and 5 are empty.

## Decision

1. **Every first-party code file opens with a header.** In Rust that's `//!` lines, after any `#![…]` attributes. In
   TS/TSX/JS it's a leading `/** … */` block, placed before `"use client"` and any `// @ts-nocheck`. Line 1 is what
   the file is for, one line. Then, where they apply: inputs → outputs, side effects (Tauri `invoke` commands called
   or `#[tauri::command]` fns defined, HTTP, SQLite, filesystem, zustand stores read or written, localStorage), key
   exports, and invariants.
2. **`docs/MODULES.md` is generated** from the headers by `scripts/docs_sync.py` and never edited by hand.
3. **The gate:** `python3 scripts/docs_sync.py --check` exits 1 on a missing header, a header citing a repo path
   that does not exist, or a stale `docs/MODULES.md`. It runs in CI (`.github/workflows/docs-sync.yml`) on every push
   and pull request.
4. **Excluded:** `components/ui/`, the shadcn/ui components generated from its registry (`components.json`). They are
   kept as generated (`docs-sync.toml`).

## Safety of the placement (verified 2026-12-01)

- React: `'use client'` must be at the very beginning of a file, "above any imports or other code (comments are OK)"
  ([react.dev](https://react.dev/reference/rsc/use-client)).
- TypeScript: a `/** … */` block above `// @ts-nocheck` leaves the pragma in force. Tested with `tsc` 5.9.3 `--strict`:
  a type error under header + pragma exits 0, the same as the pragma alone. Without the pragma it exits 2.

## How this pass was done

Haiku 5.5 agents wrote 420 headers in nine batches, after reading each file in full. Each edit was insert-only at the
top of the file, and `verify_header_diff_V-0.01.py` checked every diff: 0 lines removed, 1 hunk per file, at the top,
comment lines only. `cargo check` in `src-tauri/` passed with the same 183 warnings before and after. A sample of
headers was checked by hand against the code, claim by claim. One header was reworded so its prose did not read as a
path citation.

## Reversal

Delete `.github/workflows/docs-sync.yml`. The headers remain valid documentation without the gate.
