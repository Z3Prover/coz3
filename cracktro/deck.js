(() => {
  const css = `
    .cz { --ink:#f3f5f7; --muted:#aab8c5; --ac:#69e0cf; color:var(--ink); padding:90px 120px 130px;
      font:400 30px/1.4 var(--sans); display:grid; grid-template-rows:auto 1fr auto; gap:30px; }
    .cz *, .cz *::before, .cz *::after { box-sizing:border-box; }
    .cz.loop { --ac:#f3bb70; }
    .cz h1,.cz h2,.cz h3,.cz p { margin:0; }
    .cz h1 { font:800 136px/.99 var(--display); letter-spacing:-.055em; }
    .cz h2 { max-width:1510px; font:760 80px/1.04 var(--display); letter-spacing:-.035em; }
    .cz h3 { font:650 34px/1.2 var(--display); letter-spacing:-.015em; }
    .cz em { color:var(--ac); font-style:normal; }
    .cz .eyebrow { font:550 20px/1.4 var(--mono); color:var(--ac); letter-spacing:.14em; text-transform:uppercase; margin-bottom:18px; }
    .cz .lede { color:var(--muted); font-size:29px; margin-top:20px; max-width:1390px; }
    .cz .body { min-height:0; display:grid; align-content:center; gap:26px; }
    .cz .foot { font:400 19px/1.45 var(--mono); color:var(--muted); display:flex; gap:22px; align-items:center; flex-wrap:wrap; }
    .cz a { color:var(--ac); text-decoration-thickness:1px; text-underline-offset:5px; }
    .cz a:focus-visible,.cz button:focus-visible { outline:3px solid var(--ac); outline-offset:7px; }
    .cz .grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:26px; }
    .cz .two { display:grid; grid-template-columns:1fr 1fr; gap:34px; align-items:center; }
    .cz .panel { padding:34px; background:#0b1524e8; border:1px solid #53677d80; border-radius:18px; }
    .cz .panel p { color:var(--muted); font-size:27px; margin-top:15px; }
    .cz .tag { font:500 19px/1.4 var(--mono); color:var(--ac); text-transform:uppercase; letter-spacing:.08em; }
    .cz .panel .big { font:750 102px/1 var(--display); letter-spacing:-.04em; color:var(--ac); }
    .cz .statement { font:650 51px/1.18 var(--display); letter-spacing:-.025em; max-width:1400px; }
    .cz .rule { border-left:5px solid var(--ac); padding:24px 32px; background:#101e2bb8; border-radius:0 12px 12px 0; }
    .cz code,.cz pre { font-family:var(--mono); }
    .cz pre { margin:0; white-space:pre-wrap; padding:32px; font-size:26px; line-height:1.55; color:#d5e0ec; background:#080f1c; border:1px solid #51617988; border-radius:16px; }
    .cz .term-head { display:flex; gap:9px; margin-bottom:24px; }
    .cz .term-head i { width:13px; height:13px; border-radius:100%; background:#587082; }
    .cz .terminal { padding:30px; background:#070e1a; border:1px solid #53677d80; border-radius:18px; }
    .cz .terminal pre { padding:0; border:0; border-radius:0; }
    .cz .line { display:flex; gap:20px; align-items:center; }
    .cz .arrow { color:var(--ac); font:400 44px/1 var(--mono); flex:none; }
    .cz .node { flex:1; min-width:0; padding:30px 22px; border:1px solid #53677d; border-radius:15px; background:#0b1524ec; text-align:center; }
    .cz .node b { display:block; font-size:29px; }
    .cz .node small { display:block; color:var(--muted); font:400 21px/1.45 var(--mono); margin-top:12px; }
    .cz .accent { border-color:var(--ac); box-shadow:0 0 42px #69e0cf0a; }
    .cz .badge { display:inline-block; padding:9px 16px; border:1px solid #53677d; border-radius:99px; font:500 20px/1.3 var(--mono); color:var(--muted); }
    .cz .pill { color:var(--ac); border-color:var(--ac); }
    .cz .hero { display:grid; grid-template-columns:1.2fr .8fr; align-items:center; gap:70px; }
    .cz .orbit { position:relative; height:480px; width:480px; margin:auto; border:1px solid #69e0cf55; border-radius:50%; display:grid; place-content:center; text-align:center; }
    .cz .orbit::before { content:""; position:absolute; inset:58px; border:1px dashed #69e0cf66; border-radius:50%; }
    .cz .orbit strong { font:750 106px/1 var(--display); color:var(--ac); letter-spacing:-.065em; }
    .cz .orbit span { font:500 18px/1.4 var(--mono); letter-spacing:.12em; margin-top:16px; }
    .cz .satellite { position:absolute; padding:12px 18px; background:#0c1928; border:1px solid #69e0cf80; border-radius:10px; font:450 20px/1.4 var(--mono); }
    .cz .satellite.a { top:0; left:140px; } .cz .satellite.b { bottom:74px; left:-26px; } .cz .satellite.c { bottom:74px; right:-8px; }
    .cz .beam { position:absolute; inset:-1px; border-radius:50%; border:3px solid transparent; border-top-color:var(--ac); animation:cz-orbit 14s linear infinite; }
    @keyframes cz-orbit { to { transform:rotate(360deg); } }
    .cz .route-buttons { display:flex; gap:18px; }
    .cz button.choose { cursor:pointer; padding:15px 26px; border:1px solid #53677d; border-radius:10px; background:#0b1524; color:var(--ink); font:600 25px/1.4 var(--sans); }
    .cz button.choose[aria-pressed=true] { border-color:var(--ac); background:#493520; color:#ffd79e; }
    .cz .decision { display:grid; grid-template-columns:1fr 1.15fr; align-items:center; gap:54px; }
    .cz .result { min-height:225px; padding:35px; border:1px solid var(--ac); border-radius:17px; background:#1e211fcc; }
    .cz .result h3 { color:var(--ac); font-size:43px; } .cz .result p { margin-top:18px; color:var(--muted); font-size:28px; }
    .cz .ladder { display:grid; gap:20px; }
    .cz .rung { display:grid; grid-template-columns:240px 1fr; align-items:center; gap:28px; padding:21px 28px; border-bottom:1px solid #52647a70; }
    .cz .rung b { color:var(--ac); font-size:28px; } .cz .rung span { color:var(--muted); font-size:26px; }
    .cz .gate { display:flex; align-items:center; gap:24px; padding:23px 27px; border-bottom:1px solid #52647a70; }
    .cz .gate i { font:500 25px/1 var(--mono); color:var(--ac); font-style:normal; }
    .cz .gate span { color:var(--muted); margin-left:auto; font-size:24px; }
    .cz .bar-row { display:grid; grid-template-columns:310px 1fr 90px; gap:25px; align-items:center; padding:22px 0; }
    .cz .bar-row span { color:var(--muted); font-size:27px; } .cz .track { height:56px; background:#1b2b3c; border-radius:6px; overflow:hidden; }
    .cz .bar { height:100%; background:var(--ac); width:var(--value); transform-origin:left; transition:transform .65s ease; }
    .cz [data-step].cr-reveal-hidden .bar { transform:scaleX(0); }
    .cz .bar-row b { color:var(--ac); font:700 49px/1 var(--mono); }
    .cz .mini { font:400 21px/1.5 var(--mono); color:var(--muted); }
    .cz .cr-evb { display:inline-flex; gap:10px; width:auto; height:44px; margin-top:17px; padding:7px 12px; opacity:1; color:var(--ac); border-color:#53677d; }
    .cz .cr-evb::after { content:"Show evidence"; font:500 19px/1.3 var(--mono); }
    .cz.census h2 { font-size:68px; }
    .cz.census .body { gap:16px; }
    .cz.census .statement { font-size:43px; }
    .cz.census .panel { padding:26px 34px; }
    .cz .closing { display:grid; gap:30px; text-align:center; justify-items:center; }
    .cz .closing h2 { font-size:110px; max-width:1400px; }
    .cz .links { display:flex; gap:30px; flex-wrap:wrap; font-size:26px; }
    .slide.bh .bh-t { font-size:26px !important; font-weight:650; }
    .slide.bh .bh-head h2 { font-size:104px; line-height:1; }
    /* Paired header motif: evidence widens across observe; each loop stop narrows the claim. */
    .bh-row:has(li[data-go="2"])::after { content:""; position:absolute; left:0; right:0; bottom:-46px; height:22px; background:var(--bh); opacity:.55; }
    .bh-row:has(li[data-go="2"])::after { clip-path:polygon(0 45%,100% 0,100% 100%,0 55%); }
    .bh-row:has(li[data-go="2"])::before { position:absolute; right:0; bottom:-86px; font:600 18px/1 var(--mono); letter-spacing:.1em; text-transform:uppercase; color:var(--bh2); }
    .bh-row:has(li[data-go="2"])::before { content:"evidence held before acting →"; }
        .bh-row:has(li[data-go="6"]) li::before { position:absolute; left:0; right:0; bottom:-92px; font:600 16px/1.15 var(--mono); color:var(--bh2); text-align:center; }
    .bh li[data-go="6"]::before { content:"a routed bug"; } .bh li[data-go="7"]::before { content:"one failing input"; } .bh li[data-go="8"]::before { content:"a checked speedup"; }
    .bh li[data-go="9"]::before { content:"an explained diff"; } .bh li[data-go="10"]::before { content:"partial insight"; } .bh li[data-go="11"]::before { content:"a proposal: last cut"; color:var(--bh); }
    .bh li[data-go="12"]::before { content:"coda: where it lives"; opacity:.6; font-style:italic; } .bh li[data-go="12"]::after { display:none; }
    .bh li[data-go="11"]::after { background:var(--bh2); opacity:1; box-shadow:0 0 12px var(--bh); }
    .bh li[data-go="2"] .bh-n::after, .bh li[data-go="3"] .bh-n::after, .bh li[data-go="4"] .bh-n::after { font-size:.9em; letter-spacing:.2em; color:var(--bh); }
    .bh li[data-go="2"] .bh-n::after { content:"■□□"; }
    .bh li[data-go="3"] .bh-n::after { content:"■■□"; }
    .bh li[data-go="4"] .bh-n::after { content:"■■■"; }
    .bh-row:has(li[data-go="6"]) li { position:relative; overflow:visible; }
    .bh-row:has(li[data-go="6"]) li::after { content:""; position:absolute; left:-12px; right:-12px; bottom:-56px; height:30px; background:var(--bh); opacity:.6; transform:scaleY(var(--claim)); }
    .bh li[data-go="6"] { --claim:1; } .bh li[data-go="7"] { --claim:.8; } .bh li[data-go="8"] { --claim:.62; } .bh li[data-go="9"] { --claim:.46; }
    .bh li[data-go="10"] { --claim:.32; } .bh li[data-go="11"] { --claim:.14; } .bh li[data-go="12"] { --claim:.1; }
    .bh li[data-go="11"] { border-color:var(--bh2); background:color-mix(in srgb, var(--bh) 16%, transparent); }
    .bh li[data-go="11"] .bh-n::after { content:"PEAK"; font-size:.7em; letter-spacing:.08em; color:var(--bh); }
    @media(prefers-reduced-motion:reduce) { .cz .beam { animation:none; } .cz .bar { transition:none; } }
    html.motion-off .cz .beam { animation:none; }
  `;
  const theme = (accent, warm = false) => ({
    base: warm ? [18, 17, 24] : [7, 17, 29],
    pal: warm ? ["#30231d", "#211c29", "#35271c", "#171d2d"] : ["#103138", "#11283b", "#15283e", "#0c2831"],
    grid: warm ? [243, 187, 112, .018, .035] : [105, 224, 207, .018, .045],
    accent: [accent, accent, "#f3f5f7", "#15283e"], cell: 54, ang: 0, glow: .45, drift: .15, prog: [0, 3, 5, 7],
  });
  const sound = CracktroDeck.synth({
    muted: true,
    music: {
      observe: [{ voice: "pad", note: [48, 55, 62], dur: 2, vol: .018 }],
      loop: [{ voice: "bell", note: [60, 67, 69], every: .15, vol: .025 }],
    },
  });
  CracktroDeck.create({
    width: 1920, height: 1080, css, sound,
    themes: { title: theme("#69e0cf"), observe: { ...theme("#69e0cf"), music: "observe" }, loop: { ...theme("#f3bb70", true), music: "loop" }, finale: theme("#69e0cf") },
    bands: {
      observe: { title: "Hold evidence, then act", kicker: "Answer · change · kit", subtitle: "A decided answer, a marked change, a replay kit.", question: "What does an agent need before it touches code?", id: "make-it-observable", icon: "file" },
      loop: { title: "Every stop narrows a claim", kicker: "Narrow · verify · review", question: "What stops an agent from overclaiming?", id: "bound-the-loop", icon: "pr" },
    },
    solo: { title: "CoZ3", finale: "Your next experiment" },
    last: "finale",
    tours: {
      brief: { title: "The short version", summary: "The feedback loop in five stops.", slides: ["title", "artifacts", "route", "boundaries", "next-step"] },
    },
    skins: {
      observatory: { title: "Observatory", summary: "Deep navy, quiet telemetry grid and sea-glass accents." },
      paper: { title: "Quiet room", summary: "Still dark canvas, no grid or music.", dark: { pattern: "none", glow: 0, drift: 0 }, sound: { music: false } },
      terminal: { title: "Terminal", summary: "Monospace headings and a calm signal.", type: { display: "var(--mono)" }, dark: { pattern: "lines", drift: 0, glow: .15, cell: 70 }, sound: { wave: "triangle", volume: .6 } },
    },
    type: {
      sans: '"Mona Sans", "Segoe UI", sans-serif', mono: '"Monaspace Neon", monospace',
      faces: [
        { family: "Mona Sans", src: 'url("fonts/MonaSansVF.woff2") format("woff2")', weight: "200 900", stretch: "100% 125%", display: "block" },
        { family: "Monaspace Neon", src: 'url("fonts/MonaspaceNeonVF.woff") format("woff")', weight: "200 800", display: "block" },
      ],
    },
    captions: window.CracktroCaptions,
    kit: ({ h, reveal }) => {
      const step = (n, el) => (el.dataset.step = String(n), el);
      const head = (kicker, title, lede) => {
        const [short, ...rest] = kicker.split("/");
        return h("header", {}, h("p", { class: "eyebrow" }, h("span", { class: "kicker" }, short.trim()), rest.length ? ` / ${rest.join("/").trim()}` : null), h("h2", {}, title), lede && h("p", { class: "lede" }, lede));
      };
      const foot = (...children) => h("footer", { class: "foot" }, ...children.map(child => typeof child === "string" ? h("span", {}, child) : child));
      const link = (label, href) => h("a", { href, target: "_blank", rel: "noopener noreferrer" }, label);
      const panel = (label, title, text) => h("article", { class: "panel" }, h("p", { class: "tag" }, label), h("h3", {}, title), text && h("p", {}, text));
      const node = (title, sub, cls = "") => h("div", { class: `node ${cls}` }, h("b", {}, title), h("small", {}, sub));
      const arrow = () => h("span", { class: "arrow", "aria-hidden": "true" }, "→");
      const stage = (el, count, onStep) => {
        const r = reveal(el, count, { onStep });
        return { el, enter: r.enter, onNext: r.onNext, onPrev: r.onPrev, steps: r.steps, still() { r.reset(-1); } };
      };
      const conceptual = () => foot("ILLUSTRATIVE · conceptual workflow model", link("Explore the public workflow map ↗", "https://z3prover.github.io/coz3/workflows_graph.html"));
      return { step, head, foot, link, panel, node, arrow, stage, conceptual };
    },
  });
})();
