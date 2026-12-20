#!/usr/bin/env node
// Read-only: speed scatter and Vampire-only wall for the why-vampire-wins slide.
// Parses the per-problem table of HOZ3.md (same row format as z3-vs-vampire-unique.mjs / fast-misses.mjs).
// Usage: node why-vampire-wins.mjs [--file <HOZ3.md>] [--sha <sha>] [--points]
//   --points also prints the encoded scatter strings pasted into hoz3/deck/why-vampire-wins.js.
import { fetchText } from "./progress-vs-vampire.mjs";

const SHA = "1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4";
// Same sets as scripts/hoz3.py (PROVED, SOLVED); fast = PROVED by Vampire in < 1 s.
const PROVED = new Set(["Theorem", "Unsatisfiable", "ContradictoryAxioms"]);
const SOLVED = new Set([...PROVED, "Satisfiable", "CounterSatisfiable"]);
// Start-up corner: both provers finish in under this many seconds (process start-up dominates).
const CORNER = 0.1;

const arg = name => {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const sha = arg("--sha") || SHA;

const rows = [];
fetchText("HOZ3.md", sha).split(/\r?\n/).forEach((l, i) => {
  const m = /^\| `Problems\/([A-Z]{3})\/([^`]+)\.p` \| ([\d.]+) s \/ ([^|]+?) \| ([\d.]+) s \/ ([^|]+?) \|$/.exec(l);
  if (m) rows.push({ line: i + 1, domain: m[1], name: m[2], vt: +m[3], vs: m[4], zt: +m[5], zs: m[6] });
});

const count = (xs, key) => {
  const m = {};
  for (const x of xs) m[key(x)] = (m[key(x)] || 0) + 1;
  return Object.fromEntries(Object.entries(m).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])));
};
const split = xs => ({
  n: xs.length,
  vampireFaster: xs.filter(r => r.vt < r.zt).length,
  z3Faster: xs.filter(r => r.zt < r.vt).length,
  ties: xs.filter(r => r.zt === r.vt).length,
});
const median = xs => { const a = [...xs].sort((p, q) => p - q); return a[Math.floor((a.length - 1) / 2)]; };

const both = rows.filter(r => SOLVED.has(r.vs) && SOLVED.has(r.zs));
const vOnly = rows.filter(r => SOLVED.has(r.vs) && !SOLVED.has(r.zs));
const zOnly = rows.filter(r => SOLVED.has(r.zs) && !SOLVED.has(r.vs));
const fast = vOnly.filter(r => r.vt < 1 && PROVED.has(r.vs));
const corner = both.filter(r => Math.max(r.vt, r.zt) < CORNER);
const beyond = both.filter(r => Math.max(r.vt, r.zt) >= CORNER);
const exit4 = rows.filter(r => /^Exit 4/.test(r.vs));
const pick = names => rows.filter(r => names.includes(r.name)).map(r => `${r.name} L${r.line} V ${r.vt} s/${r.vs} Z ${r.zt} s/${r.zs}`);

const out = {
  source: { repo: "Z3Prover/z3", sha, file: "HOZ3.md" },
  suite: rows.length,
  shared: {
    ...split(both),
    medianTime: { vampire: median(both.map(r => r.vt)), z3: median(both.map(r => r.zt)) },
    minTime: { vampire: Math.min(...both.map(r => r.vt)), z3: Math.min(...both.map(r => r.zt)) },
    startupCorner: { under: CORNER, ...split(corner) },
    beyondCorner: split(beyond),
  },
  vampireOnly: {
    count: vOnly.length,
    z3Result: count(vOnly, r => r.zs),
    byDomain: count(vOnly, r => r.domain),
    under1s: fast.length,
    under1sItpSeu: fast.filter(r => r.domain === "ITP" || r.domain === "SEU").length,
    medianVampire: median(vOnly.map(r => r.vt)),
  },
  z3Only: { count: zOnly.length, itp: zOnly.filter(r => r.domain === "ITP").length },
  itp: { z3Only: zOnly.filter(r => r.domain === "ITP").length, vampireOnly: vOnly.filter(r => r.domain === "ITP").length },
  vampireExit4: { count: exit4.length, z3: count(exit4, r => r.zs) },
  examples: pick(["ALG271^5", "ALG272^5", "ALG273^5", "ALG281^5", "ALG284^5"]),
};
console.log(JSON.stringify(out, null, 1));

if (process.argv.includes("--points")) {
  // Times in ms, base36, 3 chars each: shared = Vampire then Z3; Vampire-only = Vampire; Z3-only = Z3.
  const t = s => Math.round(s * 1000).toString(36).padStart(3, "0");
  console.log(JSON.stringify({
    shared: both.map(r => t(r.vt) + t(r.zt)).join(""),
    vampireOnly: vOnly.map(r => t(r.vt)).join(""),
    z3Only: zOnly.map(r => t(r.zt)).join(""),
  }));
}
