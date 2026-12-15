# CoZ3 · Evidence before autonomy

A standalone, keyboard-driven [Cracktro](https://githubnext.github.io/cracktro/)
presentation for Z3 contributors and GitHub-literate software practitioners.

**Published:** https://z3prover.github.io/coz3/cracktro/

## View

Serve this directory over HTTP (Node or Python is enough):

```powershell
python -m http.server 4329 --bind 127.0.0.1 --directory .
```

Open `http://127.0.0.1:4329/cracktro/` when run from the bench root.
Or use `node .agents\skills\cracktro\serve.mjs --port 0`.
No bundler or runtime package installation is needed.

**Controls:** Right/Space advances reveals; Alt+Right skips to the next slide.
G opens the map, / searches, C toggles conversation captions, N opens notes,
Q reduces motion, T changes skin, M enables optional synthesized sound.
Sound starts muted. The native reading mode provides a linear alternative.
The signal router is keyboard-accessible and never dispatches anything.

## Story and evidence

The deck moves from solver basics and reproducible benchmark artifacts to
signal routing, focused repairs, performance validation, snapshot triage,
trace/specification work, and explicit review boundaries.

**Privacy:** bench is private, but this deck is public. Process drawings and
example traces are explicitly illustrative. No private benchmark, workflow
source excerpt, run data, person or credential is bundled.
The only measured story is a public **Z3Prover/z3 workflow-file census** at
revision `a15196ee1b24a0135de456cadb0231d52665f697`:
40 ordinary YAML files and 18 compiled agent YAML files, collected
2026-12-14 UTC. Historical files are included; this is not workflow activation,
health, fix rate or impact evidence.

Three evidence panels quote pinned public Z3 source: the benchmark discussion
reporter, F* build inputs and the code simplifier's output contract. These
demonstrate configuration only, not observed successful outcomes.
See [the reproducible query and refresh plan](refresh/public-inventory.md)
and [JSON snapshot](data/public-inventory.json).

## Edit and reproduce

- Layout and audience: `.github\cracktro.md`.
- Canonical slide summaries, captions, visualization metadata: `slides.md`.
- Shared style/theme/helpers: `deck.js`; one slide per `deck\<id>.js`.
- Keep script order in `index.html` aligned with metadata and stable ids.
- Refresh the census: `node cracktro\refresh\public-inventory.mjs --write`.
- Engine pinned to **githubnext/cracktro v0.4.4**.
  Install: `gh skill install githubnext/cracktro skills/cracktro@v0.4.4 --agent universal --force`.
- Regenerate captions and reading metadata after edits:
  `node .agents\skills\cracktro\scaffold.mjs --reading`.
- Validate source loading:
  `node .agents\skills\cracktro\scaffold.mjs --validate-sources`.
- Story and evidence:
  `node .agents\skills\cracktro\story\check.mjs`
  and `node .agents\skills\cracktro\refresh\evidence.mjs`.
- Browser tools live in `.agents\skills\cracktro\verify`; consult each `--help`.
  Browser checks require Playwright and a browser; no browser is needed to view.

## Validation snapshot

Locally checked with Node 22 and Edge/Playwright on 2026-12-15 UTC against
cracktro v0.4.4: 14 hash-linked slides; all 59 reveal frames fit without
overflow, text overlap or text bleed; all five public evidence excerpts match
their pinned source; no broken arrows. Every slide, including the title and
band headers, has a stored story rank of at least 80 (minimum 80.3, median
87.9) from fresh reviewers who did not author the slide. The measured census
is Z3Prover/z3 at a15196e (2026-12-14): 58 workflow files, 18 of them compiled
agent workflows. Files are configuration, not runs. No optional full
story-dossier suite or recorded-voice integration is configured.

The deck uses native Cracktro navigation, slide map, notes, captions, reading,
theme and audio services. No recorded voice track or remote analytics.
All runtime and font assets are local; outbound source links open only on request.
Publish by copying the complete directory, including fonts, licenses and data.

## Licenses

Cracktro runtime: MIT; see `LICENSE.cracktro`.
Bundled font license notices are retained under `fonts`.
Original diagrams use HTML/CSS and contain no generated or third-party artwork.
Pinned GitHub source snippets are brief, attributed implementation evidence.
