---
name: cracktro-refresh-public-inventory
description: Recompute the public Z3 workflow-file census on the Agents add a layer slide.
---

## Workflows mined

| Workflow file | Repo | Role in the slide's flow | Signal mined |
|---|---|---|---|
| `.github/workflows/*.yml`, `*.yaml` (direct children) | Z3Prover/z3 | Public context only; not private bench execution | File presence and filename category |

No workflow output, private logs, issues or user identities are counted.

## 1. Slide

`deck/inventory.js`, id `inventory`, CSS prefix `cz`.
`data/public-inventory.json` is the readable snapshot;
`data/public-inventory.js` serves the identical object without an asynchronous
network fetch. Labels read `ordinaryYaml` and `compiledAgentYaml`.

## 2. Window & snapshot

Point-in-time census, not an activity window. Public Z3 revision
`67ab3505fd1c54cd2bdfae9f8aa3c93e6d5a3a11`; collected 2026-12-13 UTC.
Pinned replay should reproduce both counts exactly. To roll forward, resolve
a new public ref and change the collection date in the helper at the same time.

## 3. Sources

GitHub Git Trees API for public Z3Prover/z3. The committed snapshot retains the
full revision, endpoint, source link, file paths and blob hashes.
Refuse `truncated: true`; do not silently treat an incomplete tree as a census.

## 4. Queries

From the bench repository root, with Node and authenticated `gh` available:

```powershell
node cracktro\refresh\public-inventory.mjs
node cracktro\refresh\public-inventory.mjs --write
```

Default ref is immutable. Output JSON categories:
`ordinaryYaml: 40`, `compiledAgentYaml: 18`.
Compiled means exactly the `.lock.yml` suffix. Only direct children ending
in `.yml` or `.yaml` are included. Shared imports and Markdown prompts are
excluded, preventing prompt/compiled pairs from being counted twice.

## 5. Update steps

1. Re-run the pinned query and compare JSON to the snapshot before updating.
2. For a refresh, pass the desired full SHA (or `master`) to the helper; change
   the hardcoded collection date to the actual query date before `--write`.
3. Review both categories, automatically shared bar scale, accessibility label
   and data-source links in `deck/inventory.js`. Update the Reading table in
   `slides.md` when counts change; it is the public nonvisual equivalent.
4. Update this baseline, the deck README and any revised captions/notes.
5. Regenerate reading metadata with scaffold `--reading`; re-rank the slide.

## 6. Validation

Run the helper twice at the pin; compare normalized JSON. Run `node --check`
on the helper and slide. In preview inspect the chart's zero baseline,
units, source links, snapshot label and limitations. Check that the chart
does not imply agent efficacy, workflow activation or a bench population.
Only counts are presented; no rates, derived figures or Lean proof required.

## 7. Pitfalls

Public Z3 has historical workflow files. Presence is not enabled status.
This is not the count returned by the Actions API, and not a run census.
Do not silently remove retired filenames or relabel them active.
Do not copy private bench data into this plan or its snapshots.
The visual workflow examples elsewhere in the deck remain illustrative.

## Story

The measured comparison answers whether agentic configuration replaces
conventional automation. It shows coexistence in public source, not a causal
result. Reconsider the title if a future inventory reverses the relative
counts, or if the repository changes its compiled-workflow naming convention.
