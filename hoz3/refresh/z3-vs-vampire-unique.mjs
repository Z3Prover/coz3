#!/usr/bin/env node
// Read-only: parses HOZ3.md (per-problem table, Z3Prover/z3 branch geoff, pinned SHA) and prints the solved-set
// comparison as JSON. Usage: node z3-vs-vampire-unique.mjs [--file <path>] [--sha <sha>] [--summary]
// Roll forward: set SHA to `gh api repos/$SOURCE_REPO/commits/geoff --jq .sha` and update the plan baseline.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const SOURCE_REPO = process.env.HOZ3_REPO || "Z3Prover/z3";
const SHA = "1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4";
const FILE = "HOZ3.md";
// Same sets as scripts/hoz3.py (PROVED, SOLVED).
const PROVED = new Set(["Theorem", "Unsatisfiable", "ContradictoryAxioms"]);
const SOLVED = new Set([...PROVED, "Satisfiable", "CounterSatisfiable"]);
const N_EX = 6;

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

const fetchText = (file, sha) => {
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

const cell = s => {
  const m = /^([\d.]+) s \/ (.+)$/.exec(s.trim());
  if (!m) throw new Error(`bad cell: ${s}`);
  return { t: +m[1], status: m[2] };
};

const count = (xs, key) => {
  const m = {};
  for (const x of xs) m[key(x)] = (m[key(x)] || 0) + 1;
  return Object.fromEntries(Object.entries(m).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])));
};
const top = (obj, n = 10) => Object.fromEntries(Object.entries(obj).slice(0, n));
const names = (xs, n = N_EX) => xs.slice(0, n).map(r => r.name);

export const parseResults = text => {
  const rows = [];
  let header = {};
  for (const l of text.split(/\r?\n/)) {
    const rev = /^Z3 checkout revision: `([0-9a-f]+)`/.exec(l);
    if (rev) header.z3Revision = rev[1];
    const s = /^- (Vampire|Z3): \*\*(\d+)\/(\d+) solved\*\*.*; (\d+) workers\./.exec(l);
    if (s) header[s[1].toLowerCase()] = { reported: +s[2], suite: +s[3], workers: +s[4] };
    const m = /^\| `Problems\/([A-Z]{3})\/([^`]+)\.p` \| ([^|]+) \| ([^|]+) \|$/.exec(l);
    if (!m) continue;
    const v = cell(m[3]), z = cell(m[4]);
    rows.push({ domain: m[1], name: m[2], v, z, vs: SOLVED.has(v.status), zs: SOLVED.has(z.status) });
  }
  const z3Only = rows.filter(r => r.zs && !r.vs);
  const vOnly = rows.filter(r => r.vs && !r.zs);
  const both = rows.filter(r => r.vs && r.zs);
  const exits = rows.filter(r => /^Exit /.test(r.v.status));
  const z3Exits = rows.filter(r => /^Exit /.test(r.z.status));
  const sel = (xs, f) => xs.filter(f);
  return {
    header,
    totals: {
      suite: rows.length,
      z3: rows.filter(r => r.zs).length,
      vampire: rows.filter(r => r.vs).length,
      both: both.length,
      z3Only: z3Only.length,
      vampireOnly: vOnly.length,
      neither: rows.filter(r => !r.vs && !r.zs).length,
      union: rows.filter(r => r.vs || r.zs).length,
    },
    statusAll: { z3: count(rows, r => r.z.status), vampire: count(rows, r => r.v.status) },
    z3Only: {
      byStatus: count(z3Only, r => r.z.status),
      vampireResult: count(z3Only, r => r.v.status.replace(/ \(no SZS status\)/, "")),
      byDomain: top(count(z3Only, r => r.domain), 12),
      under05s: z3Only.filter(r => r.z.t < 0.5).length,
    },
    vampireOnly: {
      byStatus: count(vOnly, r => r.v.status),
      z3Result: count(vOnly, r => r.z.status),
      byDomain: top(count(vOnly, r => r.domain), 12),
      under1sProved: vOnly.filter(r => r.v.t < 1 && PROVED.has(r.v.status)).length,
    },
    shared: {
      both: both.length,
      z3Faster: both.filter(r => r.z.t < r.v.t).length,
      vampireFaster: both.filter(r => r.v.t < r.z.t).length,
      statusDisagree: both.filter(r => r.v.status !== r.z.status).map(r => `${r.name}: V ${r.v.status} / Z3 ${r.z.status}`),
    },
    vampireExits: {
      count: exits.length,
      byCode: count(exits, r => r.v.status),
      z3SolvesThem: exits.filter(r => r.zs).length,
      byDomain: top(count(exits, r => r.domain), 12),
      examples: names(exits),
      examplesZ3Solves: names(exits.filter(r => r.zs)),
    },
    z3Exits: { count: z3Exits.length, examples: names(z3Exits) },
    examples: {
      graUnsatisfiableZ3Only: names(sel(z3Only, r => r.domain === "GRA" && r.z.status === "Unsatisfiable")),
      sevCounterSatisfiableZ3Only: names(sel(z3Only, r => r.domain === "SEV" && r.z.status === "CounterSatisfiable")),
      itpTheoremZ3Only: names(sel(z3Only, r => r.domain === "ITP" && r.z.status === "Theorem")),
      counterSatisfiableZ3Only: names(sel(z3Only, r => r.z.status === "CounterSatisfiable" && r.domain !== "SEV")),
      vampireExit4: names(sel(exits, r => r.v.status.startsWith("Exit 4"))),
      vampireOnlyTheorem: names(sel(vOnly, r => r.v.status === "Theorem")),
      vampireOnlyFastProofs: names(sel(vOnly, r => r.v.t < 1 && PROVED.has(r.v.status))),
    },
  };
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const sha = arg("--sha") || SHA;
  const out = parseResults(fetchText(FILE, sha));
  print({ source: { repo: SOURCE_REPO, sha, file: FILE }, ...out });
}
