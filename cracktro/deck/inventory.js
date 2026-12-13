CracktroDeck.slide({
  id: "inventory",
  build: ({ h, head, foot, link, step, stage }) => {
    const data = window.Coz3Inventory;
    const maximum = Math.max(1, data.ordinaryYaml, data.compiledAgentYaml);
    const bar = (label, n, nstep) => step(nstep, h("div", { class: "bar-row" }, h("span", {}, label),
      h("div", { class: "track" }, h("div", { class: "bar", style: { "--value": `${100 * n / maximum}%` } })), h("b", {}, String(n))));
    const el = h("section", { class: "slide cz loop census" },
      head("Measured context / public Z3 workflow-file census", "Agents add a layer. Deterministic CI still matters.", "An inventory of public source files—not private bench activity, health or impact."),
      h("div", { class: "body" },
        h("div", { class: "panel", role: "img", "aria-label": `${data.ordinaryYaml} ordinary workflow YAML files and ${data.compiledAgentYaml} compiled agent workflow YAML files. Counts of files, not runs. Zero-based bar scale from zero to ${maximum} files.` },
          h("p", { class: "tag" }, "Measured / workflow YAML files / zero-based bars"),
          bar("Ordinary YAML", data.ordinaryYaml, 1),
          bar("Compiled agent YAML", data.compiledAgentYaml, 2),
          h("p", { class: "mini" }, "0", h("span", { style: { float: "right" } }, `${maximum} files`))),
        step(3, h("p", { class: "statement" }, "File presence ≠ enabled workflow.", h("br"), h("em", {}, "Activity ≠ adoption ≠ correctness."))),
        h("p", { class: "mini" }, `Z3Prover/z3 · revision ${data.revision.slice(0, 7)} · snapshot ${data.snapshot} · historical entries included`)),
      foot(link("Inspect the pinned source tree ↗", data.source), link("Reproduce this census ↗", "./refresh/public-inventory.md"), link("Download JSON snapshot ↗", "./data/public-inventory.json")));
    return { group: "loop", notes: `What: Measured counts of workflow files in public Z3Prover/z3 at pinned revision ${data.revision}. ${data.ordinaryYaml} ordinary YAML files and ${data.compiledAgentYaml} compiled .lock.yml files, counted in a non-truncated Git tree snapshot on ${data.snapshot}.\nWhy: The source census offers context, not evidence of agent efficacy. Includes historical files; file presence does not imply a workflow is enabled. This is not a bench count.\nWhen: Reveal one bar at a time; the final warning is the point. No run-success, speedup or adoption claim is made.`, ...stage(el, 3) };
  },
});
