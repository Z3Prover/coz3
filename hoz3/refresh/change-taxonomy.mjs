#!/usr/bin/env node
// Read-only: recounts the change-taxonomy slide figures from the committed classification data/change-taxonomy.json
// (feature commits of Z3Prover/z3 branch geoff, each with a category, family and paired gains) and prints JSON.
// --verify-git also lists base...head with `gh api` and checks that every classified or measurement SHA is in the range
// and that the two lists cover it exactly.
// Usage: node change-taxonomy.mjs [--file data/change-taxonomy.json] [--verify-git]
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { relative } from "node:path";
import { fileURLToPath } from "node:url";

const arg = name => {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const file = arg("--file") || new URL("./data/change-taxonomy.json", import.meta.url);
const data = JSON.parse(readFileSync(file, "utf8"));
const CATS = ["algorithmic", "heuristic", "special"];
const pct = (a, b) => Math.round((100 * a) / b);
const sum = xs => xs.reduce((n, x) => n + x, 0);

const commits = data.commits;
const total = { commits: commits.length, pairedGains: sum(commits.map(c => c.pairedGains)) };
const categories = CATS.map(id => {
  const cs = commits.filter(c => c.category === id);
  const g = cs.map(c => c.pairedGains).sort((a, b) => b - a);
  const gains = sum(g);
  return {
    id, commits: cs.length, pairedGains: gains,
    commitShare: pct(cs.length, total.commits), gainShare: pct(gains, total.pairedGains),
    gainsPerCommit: Math.round((100 * gains) / cs.length) / 100,
    atMostOne: g.filter(x => x <= 1).length,
    gains: g,
  };
});
const ranked = [...commits].sort((a, b) => b.pairedGains - a.pairedGains);
const leadRun = ranked.findIndex(c => c.category !== ranked[0].category);
const lead = ranked.slice(0, leadRun);
const families = data.families.map(f => {
  const cs = commits.filter(c => c.family === f.id);
  return { id: f.id, category: f.category, commits: cs.length, pairedGains: sum(cs.map(c => c.pairedGains)) };
});

const out = {
  source: { file: relative(process.cwd(), typeof file === "string" ? file : fileURLToPath(file)), repo: data.snapshot.repo, head: data.snapshot.head, base: data.snapshot.base },
  total: { ...total, atMostOne: commits.filter(c => c.pairedGains <= 1).length, exactlyOne: commits.filter(c => c.pairedGains === 1).length, zero: commits.filter(c => c.pairedGains === 0).length },
  categories,
  top: ranked.slice(0, 7).map(c => ({ sha: c.sha, category: c.category, family: c.family, pairedGains: c.pairedGains, subject: c.subject })),
  leadingRun: { category: ranked[0].category, commits: lead.length, pairedGains: sum(lead.map(c => c.pairedGains)), share: pct(sum(lead.map(c => c.pairedGains)), total.pairedGains) },
  families,
};

if (process.argv.includes("--verify-git")) {
  const { repo, base, head } = data.snapshot;
  const shas = [];
  for (let page = 1; ; page++) {
    const got = JSON.parse(execFileSync("gh", ["api", `repos/${repo}/compare/${base}...${head}?per_page=100&page=${page}`, "--jq", "[.commits[].sha]"], { encoding: "utf8", maxBuffer: 64 << 20 }));
    shas.push(...got);
    if (got.length < 100) break;
  }
  const known = [...commits.map(c => c.sha), ...data.measurementCommits];
  const inRange = s => shas.some(x => x.startsWith(s));
  out.verifyGit = {
    rangeCommits: shas.length,
    classified: commits.length,
    measurement: data.measurementCommits.length,
    missingFromRange: known.filter(s => !inRange(s)),
    unclassified: shas.filter(x => !known.some(s => x.startsWith(s))).map(x => x.slice(0, 8)),
  };
}

console.log(JSON.stringify(out, (k, v) => (k === "gains" ? v.join(",") : v), 1));
