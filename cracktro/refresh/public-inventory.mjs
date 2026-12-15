import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const repository = "Z3Prover/z3";
const args = process.argv.slice(2);
const ref = args.find(arg => !arg.startsWith("--")) || "a15196ee1b24a0135de456cadb0231d52665f697";
const gh = endpoint => JSON.parse(execFileSync("gh", ["api", endpoint], { encoding: "utf8", maxBuffer: 20 * 1024 * 1024 }));
const revision = /^[0-9a-f]{40}$/.test(ref) ? ref : gh(`repos/${repository}/commits/${encodeURIComponent(ref)}`).sha;
const tree = gh(`repos/${repository}/git/trees/${revision}?recursive=1`);
if (tree.truncated) throw new Error("Truncated source tree: refusing to publish an incomplete census.");
const files = tree.tree.filter(item => item.type === "blob" && /^\.github\/workflows\/[^/]+\.ya?ml$/.test(item.path))
  .map(item => ({ path: item.path, blob: item.sha, category: item.path.endsWith(".lock.yml") ? "compiled-agent" : "ordinary" }))
  .sort((a, b) => a.path.localeCompare(b.path));
const snapshot = {
  schema: 1, repository, revision,
  snapshot: "2026-12-14",
  scope: "Direct-child workflow YAML files at one pinned public source revision; includes historical entries; file presence does not imply enabled or successful execution.",
  source: `https://github.com/${repository}/tree/${revision}/.github/workflows`,
  api: `https://api.github.com/repos/${repository}/git/trees/${revision}?recursive=1`,
  truncated: false,
  ordinaryYaml: files.filter(file => file.category === "ordinary").length,
  compiledAgentYaml: files.filter(file => file.category === "compiled-agent").length,
  files,
};
if (args.includes("--write")) {
  const dir = fileURLToPath(new URL("../data/", import.meta.url));
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}public-inventory.json`, `${JSON.stringify(snapshot, null, 2)}\n`);
  writeFileSync(`${dir}public-inventory.js`, `window.Coz3Inventory = ${JSON.stringify(snapshot)};\n`);
}
console.log(JSON.stringify(snapshot, null, 2));
