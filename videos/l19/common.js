/* Lecture 19 · Self-organising maps: data and two drawing pieces (VID.l19, short name L19). Needs l5/common.js,
   l13/common*.js and l18/common*.js first (it reuses L18.same, L18.rect, L18.line, L18.circ, L18.op).
   The app's demo kernels (js/content/nic/l19-01.js: PAINTS, winnerFig, wallDemo, unfoldDemo) are ported line for line, run
   ONCE when the page loads, and every number the script (videos/_plan/lecture-19-script.md) quotes is ASSERTED.

   COLOUR ROLES: green = the winner (BMU) and a good, ordered map; orange = neighbours that move with it, a bad start;
   blue = inputs and data; purple = map nodes and the unfolding net; red = problems (knots); grey = neutral.

   L19.PAINTS            the eight paints [name, [r, g, b]]
   L19.WIN {paint, hooks: [[name, [r,g,b], dist]], best}   winnerFig: deep red against hooks A..D, A wins (0.15)
   L19.WALL {coop: {0, 1, 25, 100, 300}, solo: {300}, first: {name, b, near}}   6 x 6 weight snapshots (rows of [r,g,b])
   L19.USED(W) -> paints with their own hook;  coop after 300: 8 of 8, solo after 300: 7 of 8, start: 6 of 8
   L19.NET {good: {0,10,20,40,80,160}, bad: {0,160}}  5 x 5 weight snapshots ([x, y] in -1..1);  L19.FOLDS(W)
   L19.rgb(w) -> "rgb(...)";  L19.wall(svg, x, y, cs) -> {set(W, {bmu, near, k})};  L19.net(svg, x, y, size, r = 9) -> {set(W, k, tone)} */
(function () {
  const V = window.VID;
  const L18 = V.l18;
  const L19 = (V.l19 = V.l19 || {});
  const same = (got, want, what) => L18.same(got, want, `l19: ${what}`);
  const rng = L18.rng;
  const f1 = (n) => n.toFixed(1);

  const PAINTS = [
    ["Poppy", [0.9, 0.15, 0.15]],
    ["Marigold", [0.95, 0.55, 0.1]],
    ["Lemon", [0.95, 0.85, 0.15]],
    ["Fern", [0.3, 0.75, 0.25]],
    ["Lagoon", [0.15, 0.65, 0.65]],
    ["Cornflower", [0.2, 0.35, 0.85]],
    ["Plum", [0.55, 0.25, 0.75]],
    ["Blossom", [0.95, 0.45, 0.7]],
  ];
  const dist = (a, b) => Math.sqrt(a.reduce((s, v, i) => s + (v - b[i]) ** 2, 0));
  const rgb = (w) => `rgb(${w.map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255)).join(",")})`;

  // winnerFig
  const WIN = (() => {
    const paint = [0.9, 0.2, 0.2];
    const hooks = [
      ["A", [0.8, 0.3, 0.25]],
      ["B", [0.3, 0.7, 0.3]],
      ["C", [0.25, 0.3, 0.8]],
      ["D", [0.9, 0.8, 0.2]],
    ].map(([n, w]) => [n, w, dist(paint, w)]);
    return { paint, hooks, best: hooks.reduce((a, b) => (b[2] < a[2] ? b : a))[0] };
  })();

  // wallDemo
  const G = 6,
    T = 300;
  function wall(mode, keep) {
    const r = rng(3);
    const W = Array.from({ length: G * G }, () => [0.4 + r() * 0.2, 0.4 + r() * 0.2, 0.4 + r() * 0.2]);
    const snaps = { 0: W.map((w) => w.slice()) };
    let first = null;
    for (let t = 0; t < T; t++) {
      const base = PAINTS[Math.floor(r() * PAINTS.length)];
      const p = base[1].map((v) => Math.min(1, Math.max(0, v + (r() - 0.5) * 0.1)));
      let b = 0,
        bd = Infinity;
      W.forEach((w, i) => {
        const d = dist(w, p);
        if (d < bd) ((bd = d), (b = i));
      });
      const f = Math.max(0, 1 - t / T);
      const eta = 0.05 + 0.55 * f,
        rad = mode === "coop" ? 0.5 + 3 * f : 0;
      const bx = b % G,
        by = Math.floor(b / G),
        near = [];
      W.forEach((w, i) => {
        if (Math.hypot((i % G) - bx, Math.floor(i / G) - by) <= rad + 1e-9) {
          near.push(i);
          for (let k = 0; k < 3; k++) w[k] += eta * (p[k] - w[k]);
        }
      });
      if (!first) first = { name: base[0], p, b, near };
      if (keep.includes(t + 1)) snaps[t + 1] = W.map((w) => w.slice());
    }
    return { snaps, first };
  }
  const coop = wall("coop", [1, 25, 100, 300]);
  const solo = wall("solo", [300]);
  const USED = (W) =>
    new Set(PAINTS.map(([, p]) => W.reduce((bi, w, i) => (dist(w, p) < dist(W[bi], p) ? i : bi), 0))).size;
  const WALL = { coop: coop.snaps, solo: solo.snaps, first: coop.first, G };

  // unfoldDemo
  const U = 5,
    UT = 160;
  function unfold(start, keep) {
    const r = rng(start === "good" ? 5 : 9),
      W = [];
    for (let y = 0; y < U; y++)
      for (let x = 0; x < U; x++) {
        if (start === "good") W.push([(r() - 0.5) * 0.2, (r() - 0.5) * 0.2]);
        else {
          let gx = (x / (U - 1)) * 1.2 - 0.6;
          const gy = (y / (U - 1)) * 1.2 - 0.6;
          if (y >= U / 2) gx = -gx;
          W.push([gx + (r() - 0.5) * 0.05, gy + (r() - 0.5) * 0.05]);
        }
      }
    const snaps = { 0: W.map((w) => w.slice()) };
    for (let t = 0; t < UT; t++) {
      const p = [r() * 2 - 1, r() * 2 - 1];
      let b = 0,
        bd = Infinity;
      W.forEach((w, i) => {
        const d = (w[0] - p[0]) ** 2 + (w[1] - p[1]) ** 2;
        if (d < bd) ((bd = d), (b = i));
      });
      const f = Math.max(0, 1 - t / UT),
        f2 = Math.max(0, 1 - t / (start === "good" ? UT : 30));
      const eta = 0.05 + 0.45 * f,
        rad = 0.5 + (U / 2) * f2;
      const bx = b % U,
        by = Math.floor(b / U);
      W.forEach((w, i) => {
        const g = Math.hypot((i % U) - bx, Math.floor(i / U) - by);
        if (g <= rad) {
          const h = Math.exp(-(g * g) / (2 * Math.max(rad, 0.5) ** 2));
          w[0] += eta * h * (p[0] - w[0]);
          w[1] += eta * h * (p[1] - w[1]);
        }
      });
      if (keep.includes(t + 1)) snaps[t + 1] = W.map((w) => w.slice());
    }
    return snaps;
  }
  const FOLDS = (W) => {
    let pos = 0,
      neg = 0;
    for (let y = 0; y < U - 1; y++)
      for (let x = 0; x < U - 1; x++) {
        const a = W[y * U + x],
          b = W[y * U + x + 1],
          d = W[(y + 1) * U + x];
        (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]) > 0 ? pos++ : neg++;
      }
    return Math.min(pos, neg);
  };
  const NET = { good: unfold("good", [10, 20, 40, 80, 160]), bad: unfold("bad", [160]), U };

  // ---------- asserts ----------
  same(WIN.best, "A", "hook A wins the deep red paint");
  same(+WIN.hooks[0][2].toFixed(2), 0.15, "distance to A is 0.15");
  same(
    WIN.hooks.slice(1).every((h) => h[2] > 0.6),
    true,
    "B, C and D are all far away",
  );
  same(
    [USED(WALL.coop[0]), USED(WALL.coop[300]), USED(WALL.solo[300])],
    [6, 8, 7],
    "paints with their own hook: start 6, coop 8, winner only 7",
  );
  same(WALL.first.name, "Cornflower", "the first paint is Cornflower");
  same(WALL.first.near.length > 1, true, "the first paint moves its neighbours too");
  same(
    [0, 160].map((s) => FOLDS(NET.good[s])).concat(FOLDS(NET.bad[160])),
    [FOLDS(NET.good[0]), 0, 6],
    "good start ends flat (0 folds), bad start keeps 6",
  );

  // ---------- drawing ----------
  L19.wall = (svg, x, y, cs) => {
    const cells = Array.from({ length: G * G }, (_, i) =>
      L18.rect(svg, {
        x: x + (i % G) * cs,
        y: y + Math.floor(i / G) * cs,
        w: cs - 8,
        h: cs - 8,
        rx: 10,
        tone: "grey",
        fill: "dim",
        sw: 4,
      }),
    );
    return {
      cells,
      set(W, { bmu = -1, near = [], k = 1 } = {}) {
        cells.forEach((c, i) => {
          c.style.fill = rgb(W[i]);
          const tone = i === bmu ? "green" : near.includes(i) ? "orange" : "grey";
          c.style.stroke = tone === "grey" ? "var(--line-2)" : V.l13.tone(tone).c;
          c.setAttribute("stroke-width", tone === "grey" ? 3 : 8);
          L18.op(c, k);
        });
      },
    };
  };
  L19.net = (svg, x, y, size, r = 9) => {
    const X = (v) => x + ((v + 1) / 2) * size,
      Y = (v) => y + ((1 - v) / 2) * size;
    const box = L18.rect(svg, { x, y, w: size, h: size, rx: 10, tone: "grey", fill: "none", sw: 4 });
    const lines = [];
    for (let i = 0; i < 2 * U * (U - 1); i++) lines.push(L18.line(svg, [0, 0], [0, 0], "purple", 5));
    const dots = Array.from({ length: U * U }, () => L18.circ(svg, 0, 0, r, "purple"));
    return {
      box,
      set(W, k = 1, tone = "purple") {
        let n = 0;
        for (let yy = 0; yy < U; yy++)
          for (let xx = 0; xx < U; xx++) {
            const a = W[yy * U + xx];
            [
              [1, 0],
              [0, 1],
            ].forEach(([dx, dy]) => {
              if (xx + dx >= U || yy + dy >= U) return;
              const b = W[(yy + dy) * U + xx + dx],
                l = lines[n++];
              l.setAttribute("x1", f1(X(a[0])));
              l.setAttribute("y1", f1(Y(a[1])));
              l.setAttribute("x2", f1(X(b[0])));
              l.setAttribute("y2", f1(Y(b[1])));
              l.style.stroke = V.l13.tone(tone).c;
              L18.op(l, k);
            });
          }
        dots.forEach((d, i) => {
          d.setAttribute("cx", f1(X(W[i][0])));
          d.setAttribute("cy", f1(Y(W[i][1])));
          L18.paint(d, tone);
          L18.op(d, k);
        });
        L18.op(box, k);
      },
    };
  };
  /** Blend two weight snapshots (each an array of number arrays) by k. */
  L19.mix = (A, B, k) => A.map((a, i) => a.map((v, j) => v + (B[i][j] - v) * k));

  Object.assign(L19, { same, PAINTS, WIN, WALL, USED, NET, FOLDS, rgb, dist });
})();
