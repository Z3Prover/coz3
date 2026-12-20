#!/usr/bin/env node
// Read-only: partitions the Z3-only problems of HOZ3.md (Z3Prover/z3 branch geoff, pinned SHA) into the reason
// classes of research/compare.md and prints counts, examples (with HOZ3.md line numbers) and the honesty checks
// (ITP both ways, Vampire Exit 4 rows). Usage: node why-z3-wins.mjs [--file <path>] [--sha <sha>]
// Same row format and SOLVED set as z3-vs-vampire-unique.mjs (scripts/hoz3.py).
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const SOURCE_REPO = process.env.HOZ3_REPO || "Z3Prover/z3";
const SHA = "1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4";
const FILE = "HOZ3.md";
const SOLVED = new Set(["Theorem", "Unsatisfiable", "ContradictoryAxioms", "Satisfiable", "CounterSatisfiable"]);

const arg = name => {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const sha = arg("--sha") || SHA;
const text = arg("--file")
  ? readFileSync(arg("--file"), "utf8")
  : execFileSync("curl", ["-sfL", `https://raw.githubusercontent.com/${SOURCE_REPO}/${sha}/${FILE}`], { encoding: "utf8", maxBuffer: 64 << 20 });

const cell = s => {
  const m = /^([\d.]+) s \/ (.+)$/.exec(s.trim());
  if (!m) throw new Error(`bad cell: ${s}`);
  return { t: +m[1], status: m[2] };
};
const rows = [];
text.split(/\r?\n/).forEach((l, i) => {
  const m = /^\| `Problems\/([A-Z]{3})\/([^`]+)\.p` \| ([^|]+) \| ([^|]+) \|$/.exec(l);
  if (!m) return;
  const v = cell(m[3]), z = cell(m[4]);
  rows.push({ line: i + 1, domain: m[1], name: m[2], v, z, vs: SOLVED.has(v.status), zs: SOLVED.has(z.status) });
});

const z3Only = rows.filter(r => r.zs && !r.vs);
const vOnly = rows.filter(r => r.vs && !r.zs);
// First matching class wins; order mirrors research/compare.md "Why (by class)".
const CLASSES = [
  ["models", r => r.z.status === "CounterSatisfiable" || r.z.status === "Satisfiable"],
  ["graRamsey", r => r.domain === "GRA" && r.z.status === "Unsatisfiable"],
  ["setTheory", r => ["SEU", "SEV", "SYO"].includes(r.domain) && r.z.status === "Theorem"],
  ["itp", r => r.domain === "ITP"],
  ["theoryVampireExit", r => /^Exit /.test(r.v.status)],
  ["rest", () => true],
];
const byClass = Object.fromEntries(CLASSES.map(([k]) => [k, []]));
for (const r of z3Only) byClass[CLASSES.find(([, f]) => f(r))[0]].push(r);

const count = (xs, key) => {
  const m = {};
  for (const x of xs) m[key(x)] = (m[key(x)] || 0) + 1;
  return Object.fromEntries(Object.entries(m).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])));
};
const ex = r => `${r.name} L${r.line} V ${r.v.t} s/${r.v.status} Z3 ${r.z.t} s/${r.z.status}`;
const pick = (xs, names) => names.map(n => xs.find(r => r.name === n)).filter(Boolean).map(ex);
const exits = rows.filter(r => /^Exit /.test(r.v.status));

console.log(JSON.stringify({
  source: { repo: SOURCE_REPO, sha, file: FILE, rows: rows.length },
  z3Only: z3Only.length,
  classes: Object.fromEntries(Object.entries(byClass).map(([k, xs]) => [k, {
    count: xs.length,
    byStatus: count(xs, r => r.z.status),
    byDomain: count(xs, r => r.domain),
  }])),
  examples: {
    models: pick(byClass.models, ["SEV180^5", "SEV029^5", "SYN990^1"]),
    graRamsey: pick(byClass.graRamsey, ["GRA081^1", "GRA130^1"]),
    setTheory: pick(byClass.setTheory, ["SEU579^1", "SEV021^5"]),
    itp: pick(byClass.itp, ["ITP003^3"]),
    theoryVampireExit: byClass.theoryVampireExit.map(ex),
  },
  wholeSuiteModels: {
    z3: rows.filter(r => /^(CounterS|S)atisfiable$/.test(r.z.status)).length,
    vampire: rows.filter(r => /^(CounterS|S)atisfiable$/.test(r.v.status)).length,
  },
  graSuite: { problems: rows.filter(r => r.domain === "GRA").length, vampireSolves: rows.filter(r => r.domain === "GRA" && r.vs).length },
  itpBothWays: { z3Only: byClass.itp.length, vampireOnly: vOnly.filter(r => r.domain === "ITP").length, vampireOnlyExample: pick(vOnly, ["ITP003^1"]) },
  vampireExit: { count: exits.length, z3OnThem: count(exits, r => r.z.status) },
}, null, 1));
