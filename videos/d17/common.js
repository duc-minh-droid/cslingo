/* Lecture 17 · Scalability and sustainability of generative AI (Data Science, COM3021): the data every scene of this video
   shares (VID.d17, short name D17). PURE: no DOM, no Math.random, no Date. Stickers come from the lecture 4 kit VID.d4
   (tags, labels, chips, bars, svg layers, people) and the lecture 16 kit VID.d16 (boxes, arrows), so the page loads
   videos/l5/common.js, videos/d4/common*.js and videos/d16/common*.js first. Every number is computed here from the
   lesson's own rules (js/content/ds/ds-l17-01.js: C = 6ND, the pipeline whose slowest stage sets the pace, energy and
   carbon per day) and asserted: a wrong number throws an Error. Build captions from these values, never type a result.

   COLOUR ROLES OF THIS VIDEO (the same in every scene):
     "blue"    Parrot's service and inference (requests, the service, answering, the forward pass)
     "purple"  training and the model (adjusting weights, the backward passes, model sizes)
     "orange"  electricity, demand and attention (kWh, the demand line, the crowd of students, the total work C)
     "green"   good outcomes (a clean data set, a met target, a clean grid, the right-sized model)
     "red"     problems (the bottleneck stage, the queue, a coal grid, bad examples, a model too big for the job)
     "grey"    frames, plain labels, neutral boxes

   1. FLOPS (scene 5, lesson 17.3).  D17.FLOPS = {n: 70e9, d: 1.4e12, pass: 1.96e23, c: 5.88e23, rate: 1e18, days: 6.8,
        cText: "5.88 × 10²³", passText: "1.96 × 10²³"}
   2. PIPE (scene 7, lesson 17.5).  Stages data feed 150, memory 100, accelerators 60 answers a second; double the slowest
        until the demand of 200 is met.  D17.PIPE = {names, demand: 200, steps: [{caps: [3 numbers], rate, slow: index}] x 5}
        rates 60, 100, 120, 150, 200; slow 2, 1, 2, 0, then 1.
   3. GRID (scene 8, lesson 17.6).  2 million answers at 0.5 Wh = 1,000 kWh a day; grids 50 / 250 / 700 g per kWh give
        D17.GRID = {uses: 2e6, wh: 0.5, kwh: 1000, grids: [{name, g, kg}] (kg 50, 250, 700)}
   4. REBOUND (scene 9).  D17.REB = {base: 1000, eff: 500 (half the Wh), more: 1500 (half the Wh, three times the uses)}
   SMALL TOOLS.  D17.same(what, got, want) throws;  D17.group(n) -> "1,000";  D17.sci(v) -> "5.88 × 10²³". */
(function () {
  const V = window.VID;
  const D17 = (V.d17 = V.d17 || {});
  const same = (what, got, want) => {
    if (JSON.stringify(got) !== JSON.stringify(want))
      throw new Error(`VID.d17: ${what} is ${JSON.stringify(got)}, the script says ${JSON.stringify(want)}`);
  };
  const group = (n) => Math.round(n).toLocaleString("en-GB");
  const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  const sci = (v) => {
    const e = Math.floor(Math.log10(v) + 1e-9);
    return `${+(v / 10 ** e).toFixed(2)} × 10${[...String(e)].map((c) => SUP[+c]).join("")}`;
  };
  Object.assign(D17, { same, group, sci });

  // ---------- 1. training compute ----------
  const n = 70e9;
  const d = 1.4e12;
  const rate = 1e18;
  const c = 6 * n * d;
  const FLOPS = { n, d, pass: 2 * n * d, c, rate, days: +(c / rate / 86400).toFixed(1) };
  FLOPS.cText = sci(c);
  FLOPS.passText = sci(FLOPS.pass);
  same("6ND", [FLOPS.cText, FLOPS.passText, FLOPS.days], ["5.88 × 10²³", "1.96 × 10²³", 6.8]);
  D17.FLOPS = FLOPS;

  // ---------- 2. the moving bottleneck ----------
  const BASE = [150, 100, 60];
  const demand = 200;
  const steps = [];
  const ups = [0, 0, 0];
  for (;;) {
    const caps = BASE.map((b, i) => b * 2 ** ups[i]);
    const r = Math.min(...caps);
    steps.push({ caps, rate: r, slow: caps.indexOf(r) });
    if (r >= demand) break;
    ups[caps.indexOf(r)]++;
  }
  same(
    "bottleneck tour",
    steps.map((s) => [s.rate, s.slow]),
    [
      [60, 2],
      [100, 1],
      [120, 2],
      [150, 0],
      [200, 1],
    ],
  );
  D17.PIPE = { names: ["Data feed", "Memory", "Accelerators"], demand, steps };

  // ---------- 3. energy is not carbon ----------
  const uses = 2e6;
  const wh = 0.5;
  const kwh = (uses * wh) / 1000;
  const grids = [
    ["Windy night", 50],
    ["Average day", 250],
    ["Coal-heavy evening", 700],
  ].map(([name, g]) => ({ name, g, kg: (kwh * g) / 1000 }));
  same("grid footprints", [kwh, grids.map((x) => x.kg)], [1000, [50, 250, 700]]);
  D17.GRID = { uses, wh, kwh, grids };

  // ---------- 4. rebound ----------
  const REB = { base: kwh, eff: (uses * (wh / 2)) / 1000, more: (3 * uses * (wh / 2)) / 1000 };
  same("rebound", [REB.base, REB.eff, REB.more], [1000, 500, 1500]);
  D17.REB = REB;
})();
