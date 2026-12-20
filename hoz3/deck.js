// Minimal authoring skeleton: edit this file and the matching sections of the canonical slide list together.
// Rerunning scaffold.mjs updates engine files but preserves this talk, even without --minimal.
(() => {
  const TITLE = "HOZ3 · Higher-order Z3";
  const css = `
    .minimal { display: grid; align-content: center; gap: 36px; padding: 140px; color: #f0f6fc;
      font: 400 40px/1.4 var(--sans); }
    .minimal h1, .minimal h2 { margin: 0; font: 700 100px/1.1 var(--display); }
    .minimal p { margin: 0; max-width: 1400px; color: #c9d1d9; }
    .minimal .kicker { font: 600 28px/1.2 var(--mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--ui-accent); }
    /* Reading pane: an opaque surface laid behind a slide's bare text and charts so the band pattern never runs under them.
       Place it as an earlier sibling of the content it backs (absolute; left/top/width/height inline). */
    .hz-pane { position: absolute; box-sizing: border-box; border-radius: 16px; background: var(--surface);
      border: 1px solid color-mix(in srgb, var(--both) 14%, var(--surface)); pointer-events: none; }
    /* Surface halo for SVG labels that cross bars, lines or grid. */
    .hz-halo text, text.hz-halo { paint-order: stroke; stroke: var(--surface); stroke-width: 6px; stroke-linejoin: round; }
  `;
  // ---- THEME (skin "hoz3"): Z3 indigo chalkboard; see .cracktro-work/theme.md ----
  // Hero ramp from the Z3Prover avatar blue #3a49c0; band hues from the z3guide logo (pink, teal) and Primer gold.
  const Z3 = ["#e0e4ff", "#b3bcff", "#8593f7", "#5a6be6", "#3a49c0", "#252f86"];
  const THEMES = {
    // Horizontal ruled lines: the inference bars of a sequent proof.
    intro: { base: [11, 13, 31], pal: ["#121845", "#0e1234", "#181e52", "#0b0f2b"], grid: [179, 188, 255, 0.03, 0.085],
      pattern: "lines", ang: 0, cell: 56, glow: 1, drift: 0.6, accent: [Z3[2], Z3[3], Z3[0], Z3[4]], prog: [0, 2, 4, 7] },
    // Dots: measured data, the progress curve against Vampire.
    progress: { base: [6, 17, 24], pal: ["#051c21", "#04161b", "#072227", "#031317"], grid: [95, 216, 222, 0.05, 0.11],
      pattern: "dots", ang: 0, cell: 32, glow: 1, drift: 0.8, accent: ["#5fd8de", "#25bac2", "#c4f4f6", "#11777c"], prog: [0, 3, 5, 7] },
    // Diagonal lines: rewrite arrows (lhs ⟶ rhs) leaning forward.
    taxonomy: { base: [23, 9, 24], pal: ["#3a0e2c", "#2d0b23", "#421032", "#24091d"], grid: [255, 140, 198, 0.03, 0.08],
      pattern: "lines", ang: -Math.PI / 4, cell: 44, glow: 1, drift: 0.7, accent: ["#ff8cc6", "#ff4fa8", "#ffd1e8", "#c2177a"], prog: [0, 5, 7, 12] },
    // Tilted grid: a head-to-head board.
    versus: { base: [21, 17, 7], pal: ["#251c06", "#1e1705", "#2b2008", "#181305"], grid: [227, 179, 65, 0.035, 0.08],
      pattern: "grid", ang: Math.PI / 4, cell: 28, glow: 1, drift: 1, accent: ["#e3b341", "#d29922", "#f8e3a1", "#9a6700"], prog: [0, -2, 3, 5] },
    // Sparse, slow dots: open questions.
    limits: { base: [10, 12, 26], pal: ["#141a4a", "#0e1337", "#181f55", "#0b0f2e"], grid: [179, 188, 255, 0.04, 0.09],
      pattern: "dots", ang: 0, cell: 48, glow: 0.7, drift: 0.4, accent: [Z3[1], Z3[2], Z3[0], Z3[3]], prog: [0, -3, 2] },
  };
  THEMES.finale = { ...THEMES.intro, ang: 0, drift: 0.4, prog: [0, 7, 12] };
  THEMES.title = THEMES.intro;
  THEMES.story = THEMES.intro;
  const LIGHT_Z3 = { base: [246, 247, 255], pal: ["#eceeff", "#f1f2ff", "#e6e9ff", "#f4f5ff"], grid: [58, 73, 192, 0.05, 0.1], accent: ["#3a49c0", "#5a6be6", "#252f86", "#3a49c0"] };
  const LIGHT_THEMES = {
    intro: LIGHT_Z3, title: LIGHT_Z3, finale: LIGHT_Z3, story: LIGHT_Z3, limits: LIGHT_Z3,
    progress: { base: [242, 251, 252], pal: ["#e2f6f7", "#ebf9fa", "#dcf3f5", "#f0fbfb"], grid: [17, 119, 124, 0.05, 0.1], accent: ["#11777c", "#1b9aa1", "#0b5559", "#11777c"] },
    taxonomy: { base: [255, 245, 250], pal: ["#fde6f2", "#feeef6", "#fbdfee", "#fff2f8"], grid: [194, 23, 122, 0.05, 0.1], accent: ["#c2177a", "#e0359a", "#8a0f56", "#c2177a"] },
    versus: { base: [253, 249, 238], pal: ["#f8edd0", "#faf2dc", "#f5e7c4", "#fcf5e4"], grid: [154, 103, 0, 0.05, 0.1], accent: ["#9a6700", "#b88300", "#6b4800", "#9a6700"] },
  };
  // Semantic tokens for slides: Z3 blue vs Vampire orange (never red/green), and the three change categories.
  const TOKENS = {
    "--z3": Z3[2], "--vampire": "#ffa657", "--both": "#c9d1d9",
    "--cat-alg": Z3[2], "--cat-heur": "#5fd8de", "--cat-match": "#ff8cc6",
    "--chalk": "#f0f6fc", "--slate": "#0b0d1f",
    // Opaque card fill for text boxes over band texture/charts (never translucent), and a dimmed ink that stays >= 4.5:1 on it.
    "--surface": "#11142a", "--dim": "#9097ab",
  };
  const LIGHT_TOKENS = {
    "--z3": "#3a49c0", "--vampire": "#bc4c00", "--both": "#424a53",
    "--cat-alg": "#3a49c0", "--cat-heur": "#11777c", "--cat-match": "#c2177a",
    "--chalk": "#1f2328", "--slate": "#f6f7ff",
    "--surface": "#ffffff", "--dim": "#59636e",
  };
  const MATH_FACE = { family: "HOZ3 Math", src: 'url("assets/fonts/NotoSansMath-subset.woff2") format("woff2")', weight: "100 900",
    range: "U+0370-03FF, U+2100-214F, U+2190-21FF, U+2200-22FF, U+2308-230B, U+27C0-27FF, U+2900-29FF, U+2A00-2AFF, U+1D538-1D56B", display: "block" };
  const LOADER = { "--ld-bg": "#0b0d1f", "--ld-fg": "#f0f6fc", "--ld-muted": "#9aa3c7", "--ld-accent": Z3[2], "--ld-track": "#b3bcff26" };
  const SKINS = {
    hoz3: {
      title: "HOZ3",
      summary: "Z3 indigo chalkboard: proof-rule lines, one hue per band",
      tokens: { "--ui-accent": Z3[2], "--ui-bg": "#10132bcc", "--ui-line": "#2e3566", "--ui-fg": "#9aa3c7", "--ui-hi": "#f0f6fc", "--ui-dot": "#b3bcff40" },
      lightTokens: { "--ui-accent": "#3a49c0", "--ui-bg": "#f6f7ffcc", "--ui-line": "#d1d5ee", "--ui-fg": "#59636e", "--ui-hi": "#1f2328", "--ui-dot": "#3a49c040" },
      loader: LOADER,
    },
    // Neutral fallback for projectors and print: the starter's green grid.
    night: {
      title: "Night",
      summary: "starter green grid on a neutral canvas",
      dark: { base: [9, 14, 12], pal: ["#0a3d1f", "#0a2e1a", "#06331a", "#0b3a24"], grid: [140, 242, 166, 0.03, 0.075],
        pattern: "grid", cell: 40, ang: 0, glow: 1, drift: 1, accent: ["#5fed83", "#0fbf3e", "#bfffd1", "#08872b"] },
      tokens: { "--ui-accent": "#3fb950" },
      lightTokens: { "--ui-accent": "#1a7f37" },
      loader: { "--ld-bg": "#090e0c", "--ld-accent": "#3fb950", "--ld-muted": "#9198a1", "--ld-track": "#ffffff1f" },
    },
  };
  // ---- end THEME ----
  window.CracktroDeck.create({
    scheme: "auto",
    width: 1920,
    height: 1080,
    css,
    themes: THEMES,
    lightThemes: LIGHT_THEMES,
    tokens: TOKENS,
    lightTokens: LIGHT_TOKENS,
    skins: SKINS,
    skin: "hoz3",
    loader: { tokens: LOADER },
    // Generated band headers, inserted before each group's first slide. `title` and `limits` are header-less solos.
    bands: {
      progress: { title: "Higher-order in a week", id: "higher-order-in-a-week", kicker: "Progress",
        subtitle: "How THF reaches Z3, how it is measured, and the crossing",
        question: "Is Z3's crossing of Vampire's line real?" },
      taxonomy: { title: "Three kinds of change", id: "three-kinds-of-change", kicker: "Taxonomy",
        subtitle: "Algorithmic, general-purpose heuristic and special-purpose matching",
        question: "Which of the 112 feature commits generalize?" },
      versus: { title: "Z3 vs Vampire", id: "z3-vs-vampire", kicker: "Head to head",
        subtitle: "371 problems only Z3 solves, 311 only Vampire proves",
        question: "What can each prover solve that the other cannot?" },
    },
    solo: { title: "Title", limits: "What next" },
    tours: {
      short: { title: "Short talk", slides: ["title", "thf-encoding", "progress-curve", "change-taxonomy", "algorithmic-rules", "unique-solves", "why-z3-wins", "what-next"] },
      full: { title: "Full talk", bands: ["title", "progress", "taxonomy", "versus", "limits"] },
    },
    last: "limits",
    type: {
      sans: '"Mona Sans", "HOZ3 Math", -apple-system, "Segoe UI", sans-serif',
      mono: '"Monaspace Neon", "HOZ3 Math", ui-monospace, Menlo, monospace',
      faces: [
        { family: "Mona Sans", src: 'url("fonts/MonaSansVF.woff2") format("woff2")', weight: "200 900", stretch: "100% 125%", display: "block" },
        { family: "Monaspace Neon", src: 'url("fonts/MonaspaceNeonVF.woff") format("woff")', weight: "200 800", display: "block" },
        MATH_FACE,
      ],
    },
    captions: window.CracktroCaptions,
    voice: window.CracktroVoice,
    kit: () => ({ TITLE }),
  });
})();
