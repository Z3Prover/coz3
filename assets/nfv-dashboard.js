"use strict";

(() => {
  const $ = id => document.getElementById(id);
  const number = value => value.toLocaleString("en-US", { maximumFractionDigits: 3 });
  const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);
  const labels = {
    infrastructure_failure: "Infrastructure failure",
    "No retained audit result": "No retained audit result",
    "credit-gated": "Credit-gated",
    action_required: "Action required",
    startup_failure: "Startup failure",
  };
  const label = value => labels[value] || value;
  const tone = value => {
    if (value === "verified" || value === "completed") return "good";
    if (["failure", "refuted", "infrastructure_failure", "startup_failure", "type-check/audit failure"].includes(value)) return "bad";
    if (["credit-gated", "resources exhausted", "action_required"].includes(value)) return "warn";
    return "";
  };
  const tag = (name, count) => `<span class="tag ${tone(name)}">${escape(label(name))}: <strong>${number(count)}</strong></span>`;
  const counts = (rows, key) => {
    const result = new Map();
    for (const row of rows) result.set(row[key], (result.get(row[key]) || 0) + 1);
    return [...result].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  };
  const githubLink = (url, text) => {
    if (!/^https:\/\/github\.com\/Z3Prover\//.test(url)) return escape(text);
    return `<a href="${escape(url)}">${escape(text)}</a>`;
  };

  try {
    const data = window.NFV_HISTORY_DATA;
    if (!data || data.schema_version !== 1 || !Array.isArray(data.runs)) {
      throw new Error("The verified NFV snapshot is unavailable or has an unsupported schema.");
    }
    const all = data.runs.map(values => Object.fromEntries(data.columns.map((key, i) => [key, values[i]])));
    const ids = ["release", "action", "audit", "evidence", "from", "through", "search"];
    let page = 0;
    for (const key of ["release", "action", "audit"]) {
      for (const [value, count] of counts(all, key)) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = `${label(value)} (${count})`;
        $(key).append(option);
      }
    }
    const query = new URLSearchParams(location.search);
    for (const id of ids) {
      const value = query.get(id);
      if (value && ($(id).tagName !== "SELECT" || [...$(id).options].some(o => o.value === value))) {
        $(id).value = value;
      }
    }
    $("snapshot").textContent = `Snapshot: ${new Date(data.collected_at).toISOString().replace("T", " ").replace("Z", " UTC")} | ${number(all.length)} unique run IDs | all releases by default`;
    $("provenance").innerHTML = `<p>Collection start: ${escape(data.start)}. Collection errors: ${number(data.collection_errors)}.</p>
      <p>Workflows queried: ${data.workflows.map(w => githubLink(w.url, w.name) + ` (${escape(w.path)})`).join("; ")}.</p>
      <p class="detail">Source snapshot SHA-256: ${escape(data.source_sha256)}</p>`;

    function render() {
      const search = $("search").value.trim().toLowerCase();
      const from = $("from").value;
      const through = $("through").value;
      const invalidRange = from && through && from > through;
      const rows = all.filter(r => {
        if (invalidRange) return false;
        if (["release", "action", "audit"].some(key => $(key).value && r[key] !== $(key).value)) return false;
        const day = r.date.slice(0, 10);
        if ((from && day < from) || (through && day > through)) return false;
        const evidence = $("evidence").value;
        if (evidence === "refuted" && !(r.counts && r.counts[1] > 0)) return false;
        if (evidence === "verified" && !(r.counts && r.counts[0] > 0)) return false;
        if (evidence === "rerun" && r.attempt <= 1) return false;
        if (evidence === "aic" && r.aic === null) return false;
        if (evidence === "unknown-aic" && r.aic !== null) return false;
        if (evidence === "no-artifacts" && r.artifacts !== 0) return false;
        return !search || [r.id, r.pr, r.title, r.branch, r.sha, r.model, r.release_sha]
          .some(value => String(value ?? "").toLowerCase().includes(search));
      });
      const billed = rows.filter(r => r.aic !== null);
      const completed = rows.filter(r => r.audit === "completed");
      const props = data.outcomes.map((_, i) => completed.reduce((total, r) => total + r.counts[i], 0));
      const metrics = [
        [rows.length, "Run IDs", "Latest attempt only"],
        [completed.length, "Completed audits", "Retained analysis evidence"],
        [rows.filter(r => r.action === "success").length, "Actions success", "Not audit completion"],
        [rows.filter(r => r.attempt > 1).length, "Actions rerun IDs", "Attempt > 1"],
        [billed.reduce((sum, r) => sum + r.aic, 0), "Recorded AIC", `${billed.length}/${rows.length} runs; partial coverage`],
        [rows.filter(r => r.artifacts === 0).length, "No retained artifacts", "Evidence unavailable"],
      ];
      $("metrics").innerHTML = metrics.map(([n, title, hint]) =>
        `<div class="metric"><strong>${number(n)}</strong>${escape(title)}<span>${escape(hint)}</span></div>`).join("");
      for (const [id, key, title] of [["actions", "action", "Actions"], ["audits", "audit", "Audit evidence"], ["releases", "release", "Release / source"]]) {
        $(id).innerHTML = `<b>${title}</b>` + counts(rows, key).map(([name, n]) => tag(name, n)).join("");
      }
      $("properties").innerHTML = `<b>Properties (${number(props.reduce((a, b) => a + b, 0))})</b>` +
        data.outcomes.map((name, i) => tag(name, props[i])).join("");
      const size = $("page-size").value === "all" ? Math.max(1, rows.length) : Number($("page-size").value);
      const pages = Math.max(1, Math.ceil(rows.length / size));
      page = Math.min(page, pages - 1);
      const shown = rows.slice(page * size, (page + 1) * size);
      $("result-count").textContent = invalidRange ? "Invalid date range: From must not be after Through." :
        `${number(rows.length)} of ${number(all.length)} run IDs match${rows.length ? "" : " - no matching runs"}`;
      $("runs").innerHTML = shown.map(r => {
        const url = `https://github.com/Z3Prover/z3/actions/runs/${r.id}/attempts/${r.attempt}`;
        const outcomes = data.outcomes.map((name, i) =>
          `<td class="num" title="${escape(name)}">${r.counts === null ? '<span class="muted">Unknown</span>' : number(r.counts[i])}</td>`).join("");
        return `<tr>
          <td class="identity">${githubLink(url, r.id)} <span class="muted">attempt ${r.attempt}</span>
            ${r.pr ? " &middot; " + githubLink(`https://github.com/Z3Prover/z3/pull/${r.pr}`, `PR #${r.pr}`) : ""}
            <details><summary>${escape(r.title)}</summary><div class="detail">
              Branch: ${escape(r.branch)}<br>Commit: ${githubLink(`https://github.com/Z3Prover/z3/commit/${r.sha}`, r.sha)}
              <br>Release evidence: ${escape(r.release_basis)}${r.release_sha ? " (" + escape(r.release_sha) + ")" : ""}
              <br>Model: ${escape(r.model || "Unknown")}<br>Retained artifacts: ${r.artifacts}
              <br>AIC basis: ${escape(r.aic_basis.length ? r.aic_basis.join("; ") : "Unknown")}
            </div></details>
          </td>
          <td class="nowrap">${escape(r.date.slice(0, 10))}<br><small>${escape(r.date.slice(11, 16))} UTC</small></td>
          <td>${escape(r.release)}<br><small>${r.release_basis === "runtime summary" ? "Runtime summary" : r.release === "Unknown" ? "No version evidence" : "Source pin only"}</small></td>
          <td><span class="tag ${tone(r.action)}">${escape(label(r.action))}</span></td>
          <td><span class="tag ${tone(r.audit)}">${escape(label(r.audit))}</span></td>
          ${outcomes}
          <td class="num" title="${escape(r.aic_basis.join("; "))}">${r.aic === null ? '<span class="muted">Unknown</span>' : number(r.aic)}</td>
          <td>${r.reports.length ? r.reports.map((report, i) => githubLink(report, r.reports.length === 1 ? "Report" : `Report ${i + 1}`)).join("<br>") : '<span class="muted">Not retained</span>'}</td>
        </tr>`;
      }).join("");
      $("page-status").textContent = rows.length ? `${page * size + 1}-${Math.min((page + 1) * size, rows.length)} of ${rows.length}` : "0 results";
      $("previous").disabled = page === 0;
      $("next").disabled = page === pages - 1;
    }
    function applyFilters() {
      page = 0;
      const params = new URLSearchParams();
      for (const id of ids) if ($(id).value) params.set(id, $(id).value);
      history.replaceState(null, "", location.pathname + (params.size ? "?" + params : "") + location.hash);
      render();
    }
    $("filters").addEventListener("submit", event => event.preventDefault());
    $("filters").addEventListener("input", applyFilters);
    $("filters").addEventListener("reset", () => {
      for (const id of ids) $(id).value = "";
      applyFilters();
    });
    $("page-size").addEventListener("change", () => { page = 0; render(); });
    $("previous").addEventListener("click", () => { page--; render(); });
    $("next").addEventListener("click", () => { page++; render(); });
    render();
    $("message").hidden = true;
    $("dashboard").hidden = false;
  } catch (error) {
    console.error("NFV dashboard failed to load", error);
    $("dashboard").hidden = true;
    $("message").hidden = false;
    $("message").className = "panel error";
    $("message").textContent = `Could not load NFV dashboard: ${error.message}`;
  }
})();
