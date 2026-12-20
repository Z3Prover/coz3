#!/usr/bin/env node
// Read-only: the "fast misses" (Vampire proves in < 1 s, Z3 does not solve) for the fast-misses slide.
// Series endpoints come from HOZ3_PROGRESS.md (parseProgress in progress-vs-vampire.mjs); the remaining set,
// its domains, times and sibling versions come from the per-problem table in HOZ3.md.
// Usage: node fast-misses.mjs [--progress-file <HOZ3_PROGRESS.md>] [--results-file <HOZ3.md>] [--sha <sha>]
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { parseProgress } from "./progress-vs-vampire.mjs";

const SOURCE_REPO = process.env.HOZ3_REPO || "Z3Prover/z3";
const SHA = "1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4";
// Same sets as scripts/hoz3.py (PROVED, SOLVED); fast = PROVED by Vampire in < 1 s.
const PROVED = new Set(["Theorem", "Unsatisfiable", "ContradictoryAxioms"]);
const SOLVED = new Set([...PROVED, "Satisfiable", "CounterSatisfiable"]);
// Domain blocks drawn on the slide, in order; the rest are pooled as "other".
const GROUPS = ["ITP", "SEU", "DAT", "CSR", "COM", "SEV"];

const arg = name => {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const sha = arg("--sha") || SHA;
const load = (file, local) => {
  if (local) return readFileSync(local, "utf8");
  const url = `https://raw.githubusercontent.com/${SOURCE_REPO}/${sha}/${file}`;
  try {
    return execFileSync("curl", ["-sfL", url], { encoding: "utf8", maxBuffer: 64 << 20 });
  } catch {
    return execFileSync("gh", ["api", `repos/${SOURCE_REPO}/contents/${file}?ref=${sha}`, "-H", "Accept: application/vnd.github.raw"],
      { encoding: "utf8", maxBuffer: 64 << 20 });
  }
};

const count = (xs, key) => {
  const m = {};
  for (const x of xs) m[key(x)] = (m[key(x)] || 0) + 1;
  return Object.fromEntries(Object.entries(m).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])));
};

const rows = [];
load("HOZ3.md", arg("--results-file")).split(/\r?\n/).forEach((l, i) => {
  const m = /^\| `Problems\/([A-Z]{3})\/([^`]+)\.p` \| ([\d.]+) s \/ ([^|]+?) \| ([\d.]+) s \/ ([^|]+?) \|$/.exec(l);
  if (m) rows.push({ line: i + 1, domain: m[1], name: m[2], vt: +m[3], vs: m[4], zt: +m[5], zs: m[6] });
});
const byBase = {};
for (const r of rows) (byBase[r.name.split("^")[0]] ||= []).push(r);
const fast = rows.filter(r => r.vt < 1 && PROVED.has(r.vs) && !SOLVED.has(r.zs));
// Sibling: another ^n version of the same TPTP problem number that Z3 solves.
const sibOf = r => byBase[r.name.split("^")[0]].filter(o => o !== r && SOLVED.has(o.zs));
const sib = fast.filter(r => sibOf(r).length);
const group = r => (GROUPS.includes(r.domain) ? r.domain : "other");
const times = fast.map(r => r.vt).sort((a, b) => a - b);
const both = rows.filter(r => SOLVED.has(r.vs) && SOLVED.has(r.zs));
const prog = parseProgress(load("HOZ3_PROGRESS.md", arg("--progress-file")));

console.log(JSON.stringify({
  source: { repo: SOURCE_REPO, sha, files: ["HOZ3_PROGRESS.md", "HOZ3.md"] },
  series: { runs: prog.totalRuns, baseline: prog.baseline.missedFast, final: prog.final.missedFast, delta: prog.deltaMissedFast },
  remaining: {
    count: fast.length,
    groups: Object.fromEntries([...GROUPS, "other"].map(g => [g, fast.filter(r => group(r) === g).length])),
    byDomain: count(fast, r => r.domain),
    z3Result: count(fast, r => r.zs),
    vampireTime: { median: times[Math.floor((times.length - 1) / 2)], under01: times.filter(t => t < 0.1).length, under05: times.filter(t => t < 0.5).length },
    withSolvedSibling: {
      count: sib.length,
      byGroup: Object.fromEntries([...GROUPS, "other"].map(g => [g, sib.filter(r => group(r) === g).length])),
      examples: sib.filter(r => r.domain === "ITP").slice(0, 3).map(r => `${r.name} (V ${r.vt} s, line ${r.line}) ~ ${sibOf(r).map(o => `${o.name} (Z3 ${o.zt} s, line ${o.line})`).join(", ")}`),
    },
  },
  shared: { both: both.length, vampireFaster: both.filter(r => r.vt < r.zt).length, z3Faster: both.filter(r => r.zt < r.vt).length },
}, null, 1));
