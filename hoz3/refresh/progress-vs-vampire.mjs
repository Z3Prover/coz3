#!/usr/bin/env node
// Read-only: parses HOZ3_PROGRESS.md (Z3Prover/z3 branch geoff, pinned SHA) and prints the run series as JSON.
// Usage: node progress-vs-vampire.mjs [--file <path>] [--sha <sha>] [--summary]
// Roll forward: set SHA to `gh api repos/$SOURCE_REPO/commits/geoff --jq .sha` and update the plan baseline.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

// The slide measures the Z3 repository, not the deck checkout (data-refresh.md: name the measured repository).
const SOURCE_REPO = process.env.HOZ3_REPO || "Z3Prover/z3";
const SHA = "1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4";
const FILE = "HOZ3_PROGRESS.md";

// --summary prints one compact line per top-level key (used for the plan baseline); default is pretty JSON.
const print = obj => {
  if (!process.argv.includes("--summary")) return console.log(JSON.stringify(obj, null, 1));
  const lines = Object.entries(obj).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`);
  console.log(`{\n${lines.join(",\n")}\n}`);
};

const arg = name => {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : undefined;
};

export const fetchText = (file, sha) => {
  const local = arg("--file");
  if (local) return readFileSync(local, "utf8");
  const url = `https://raw.githubusercontent.com/${SOURCE_REPO}/${sha}/${file}`;
  try {
    return execFileSync("curl", ["-sfL", url], { encoding: "utf8", maxBuffer: 64 << 20 });
  } catch {
    return execFileSync("gh", ["api", `repos/${SOURCE_REPO}/contents/${file}?ref=${sha}`, "-H", "Accept: application/vnd.github.raw"],
      { encoding: "utf8", maxBuffer: 64 << 20 });
  }
};

export const parseProgress = text => {
  const lines = text.split(/\r?\n/);
  const start = lines.findIndex(l => l.startsWith("| Run | Z3 solved | Vampire solved |"));
  if (start < 0) throw new Error("progress table header not found");
  const runs = [];
  for (const l of lines.slice(start + 2)) {
    if (!l.startsWith("|")) break;
    const c = l.split("|").slice(1, -1).map(s => s.trim());
    runs.push({ label: c[0], z3: +c[1], vampire: +c[2], missedFast: +c[3], suite: +c[4] });
  }
  const peak = runs.reduce((a, r) => (r.z3 > a.z3 ? r : a), runs[0]);
  const firstCross = runs.find(r => r.z3 > r.vampire);
  // Investigations report a "paired-adjusted total" that removes 2-3 s boundary noise found by paired rechecks.
  const adjusted = [];
  for (const sec of text.split(/\n(?=##+ )/).slice(1)) {
    const all = [...sec.matchAll(/adjusted\s+total\s+is\s+\*\*([\d,]+)\*\*/g)];
    if (all.length) adjusted.push({ section: sec.slice(0, sec.indexOf("\n")).replace(/^#+ /, ""), adjusted: +all.at(-1)[1].replace(/,/g, "") });
  }
  const vampireValues = [...new Set(runs.map(r => r.vampire))];
  return {
    totalRuns: runs.length,
    suite: runs.at(-1).suite,
    baseline: runs[0],
    final: runs.at(-1),
    peak,
    firstCross: firstCross ? { label: firstCross.label, index: runs.indexOf(firstCross), z3: firstCross.z3, vampire: firstCross.vampire } : null,
    runsAheadOfVampire: runs.filter(r => r.z3 > r.vampire).length,
    vampireConstant: vampireValues.length === 1,
    series: runs.map(({ label, z3, vampire, missedFast }) => ({ label, z3, vampire, missedFast })),
    adjusted: {
      note: "paired-adjusted Z3 totals from Investigations, document order; sections without one are omitted",
      latest: adjusted.at(-1) ?? null,
      firstAtOrAboveVampire: adjusted.find(a => a.adjusted >= runs[0].vampire) ?? null,
      firstAboveVampire: adjusted.find(a => a.adjusted > runs[0].vampire) ?? null,
      series: adjusted,
    },
    deltaZ3: runs.at(-1).z3 - runs[0].z3,
    deltaMissedFast: runs.at(-1).missedFast - runs[0].missedFast,
  };
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const sha = arg("--sha") || SHA;
  const out = parseProgress(fetchText(FILE, sha));
  print({ source: { repo: SOURCE_REPO, sha, file: FILE }, ...out });
}
