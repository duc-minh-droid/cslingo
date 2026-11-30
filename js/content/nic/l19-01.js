/* l19-01: Lecture 19 (self-organising maps): shared helpers (quick checks, predicts), static figures and the two demos (the paint-wall SOM and the unfolding grid). Lessons are in l19-02.js and l19-03.js, the workshop in l19-workshop.js. Running example: Wren's paint shop, where a wall of hooks learns to hang similar paints side by side. */
(function () {
  const N = NIC;
  const { el, qs } = N;
  const sh = (NIC.shared.nicL19 = NIC.shared.nicL19 || {});

  /** Spec: "question | right answer | wrong | wrong | why" (the engine shuffles the order). */
  const parts = (spec) => {
    const x = spec.split(" | ");
    return { q: x[0], opts: x.slice(1, -1), why: x[x.length - 1] };
  };
  const C = (spec) => {
    const { q, opts, why } = parts(spec);
    return { q, o: opts, a: 0, why };
  };
  const pr = (id, spec) => N.predict((({ q, opts, why }) => ({ id, q, opts, a: 0, why }))(parts(spec)));
  const rng = (a) => () => {
    a = (a * 1664525 + 1013904223) >>> 0;
    return a / 4294967296;
  };
  const card = (root, title, inner) => {
    const c = el(`<div class="card nw19-demo"><div class="card-head"><h2>${title}</h2></div>${inner}</div>`);
    root.appendChild(c);
    return c;
  };
  const stat = (lab, v, c = "") => `<div class="nw19-stat ${c}"><small>${lab}</small><b>${v}</b></div>`;
  const rgb = (w) => `rgb(${w.map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255)).join(",")})`;

  // ---------- the paints (red, green, blue amounts, 0 to 1) ----------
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

  // ---------- static figures ----------
  /** Supervised (examples with answers) against unsupervised (no answers, find groups). */
  const superFig = () =>
    N.fig.compare(
      {
        title: "Supervised",
        c: "blue",
        body: "Inputs <b>and</b> targets: 'this paint is called Poppy'. Learn the rule.",
      },
      { title: "Unsupervised", c: "teal", body: "Inputs only, no targets. Find the groups and patterns yourself." },
    );

  /** The SOM architecture: three input nodes (red, green, blue), each wired to every node of a small map. */
  const archFig = () => {
    const ins = ["red", "green", "blue"],
      map = [];
    for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) map.push([250 + x * 55, 30 + y * 50]);
    const lines = ins
      .map((_, i) =>
        map
          .map(
            ([mx, my]) =>
              `<line x1="92" y1="${45 + i * 50}" x2="${mx - 14}" y2="${my + 14}" stroke="var(--line-2)" stroke-width="1.2"/>`,
          )
          .join(""),
      )
      .join("");
    return `<svg class="nw19-svg" viewBox="0 0 440 190" role="img" aria-label="Three input nodes, red, green and blue, on the left. Each one is connected to every node of a three by three map on the right by a weighted line.">${lines}${ins
      .map(
        (t, i) =>
          `<circle cx="70" cy="${45 + i * 50}" r="20" fill="var(--blue)" fill-opacity=".18" stroke="var(--blue)" stroke-width="2"/><text x="70" y="${50 + i * 50}" text-anchor="middle" class="nw19-s">${t}</text>`,
      )
      .join(
        "",
      )}${map.map(([x, y]) => `<rect x="${x - 14}" y="${y}" width="28" height="28" rx="7" fill="var(--teal)" fill-opacity=".25" stroke="var(--teal)" stroke-width="2"/>`).join("")}<text x="70" y="185" text-anchor="middle" class="nw19-s">input nodes</text><text x="305" y="185" text-anchor="middle" class="nw19-s">map nodes</text></svg>`;
  };

  /** One paint and four hooks: the distance to each hook, the nearest one wins. */
  const winnerFig = (paint = [0.9, 0.2, 0.2]) => {
    const hooks = [
      ["A", [0.8, 0.3, 0.25]],
      ["B", [0.3, 0.7, 0.3]],
      ["C", [0.25, 0.3, 0.8]],
      ["D", [0.9, 0.8, 0.2]],
    ];
    const ds = hooks.map(([n, w]) => [n, w, dist(paint, w)]);
    const best = ds.reduce((a, b) => (b[2] < a[2] ? b : a))[0];
    return `<svg class="nw19-svg" viewBox="0 0 440 170" role="img" aria-label="A new paint is compared with four hooks. Distances: ${ds.map(([n, , d]) => `${n} ${d.toFixed(2)}`).join(", ")}. Hook ${best} is nearest, so it wins.">
      <rect x="20" y="55" width="60" height="60" rx="12" fill="${rgb(paint)}" stroke="var(--line-2)" stroke-width="2"/><text x="50" y="140" text-anchor="middle" class="nw19-s">new paint</text>${ds
        .map(
          ([n, w, d], i) =>
            `<line class="draw" x1="82" y1="85" x2="${190 + i * 65}" y2="70" stroke="var(--${n === best ? "teal" : "line-2"})" stroke-width="${n === best ? 4 : 2}"/><rect x="${170 + i * 65}" y="40" width="40" height="40" rx="10" fill="${rgb(w)}" stroke="var(--${n === best ? "teal" : "line-2"})" stroke-width="${n === best ? 4 : 2}"/><text x="${190 + i * 65}" y="30" text-anchor="middle" class="nw19-t">${n}</text><text x="${190 + i * 65}" y="104" text-anchor="middle" class="nw19-s">${d.toFixed(2)}</text>`,
        )
        .join(
          "",
        )}<text x="320" y="140" text-anchor="middle" class="nw19-s">distance to each hook (smaller = closer)</text></svg>`;
  };

  // ---------- demo 1: the paint wall (a 6 by 6 colour SOM) ----------
  const G = 6,
    T = 300;
  /** o: {title, onStat({steps, eta, rad, miss, used, mode})} */
  function wallDemo(root, life, o = {}) {
    let S,
      mode = "coop";
    const reset = () => {
      const r = rng(3);
      S = { r, t: 0, W: Array.from({ length: G * G }, () => [0.4 + r() * 0.2, 0.4 + r() * 0.2, 0.4 + r() * 0.2]) };
      S.last = null;
    };
    const sched = () => {
      const f = Math.max(0, 1 - S.t / T);
      return { eta: 0.05 + 0.55 * f, rad: mode === "coop" ? 0.5 + 3 * f : 0 };
    };
    const step = () => {
      const base = PAINTS[Math.floor(S.r() * PAINTS.length)];
      const p = base[1].map((v) => Math.min(1, Math.max(0, v + (S.r() - 0.5) * 0.1)));
      let b = 0,
        bd = Infinity;
      S.W.forEach((w, i) => {
        const d = dist(w, p);
        if (d < bd) ((bd = d), (b = i));
      });
      const { eta, rad } = sched();
      const bx = b % G,
        by = Math.floor(b / G),
        near = [];
      S.W.forEach((w, i) => {
        if (Math.hypot((i % G) - bx, Math.floor(i / G) - by) <= rad + 1e-9) {
          near.push(i);
          for (let k = 0; k < 3; k++) w[k] += eta * (p[k] - w[k]);
        }
      });
      S.t++;
      S.last = { name: base[0], p, b, near };
    };
    reset();
    const c = card(
      root,
      o.title || "Wren's paint wall",
      `<div class="controls" data-c></div><div class="controls"><button class="btn primary" data-a="1">Hang 1 paint</button><button class="btn" data-a="25">Hang 25</button><button class="btn" data-a="all">Train to the end</button><button class="btn ghost" data-a="rs">Start again</button></div><div class="nw19-wall" data-p></div><p class="nw19-legend"><span class="nw19-k teal"></span>winner (best matching hook) <span class="nw19-k amber"></span>neighbours that moved too</p><p class="nw19-note" data-n aria-live="polite"></p><div class="nw19-stats" data-t></div>`,
    );
    const draw = () => {
      const { eta, rad } = sched();
      const L = S.last;
      const used = new Set(PAINTS.map(([, p]) => S.W.reduce((bi, w, i) => (dist(w, p) < dist(S.W[bi], p) ? i : bi), 0)))
        .size;
      const miss = PAINTS.reduce((s, [, p]) => s + Math.min(...S.W.map((w) => dist(w, p))), 0) / PAINTS.length;
      const cs = 44;
      qs("[data-p]", c).innerHTML =
        `<svg class="nw19-svg" viewBox="0 0 ${G * cs + 110} ${G * cs + 10}" role="img" aria-label="A ${G} by ${G} wall of hooks, each painted with its current colour. After ${S.t} paints${L ? `, the last paint, ${L.name}, went to hook ${L.b + 1} and ${L.near.length - 1} neighbours moved with it` : ""}.">${S.W.map(
          (w, i) =>
            `<rect x="${(i % G) * cs + 5}" y="${Math.floor(i / G) * cs + 5}" width="${cs - 6}" height="${cs - 6}" rx="8" fill="${rgb(w)}" stroke="var(--${L && i === L.b ? "teal" : L && L.near.includes(i) ? "amber" : "line"})" stroke-width="${L && L.near.includes(i) ? 4 : 2}"/>`,
        ).join(
          "",
        )}${L ? `<rect x="${G * cs + 30}" y="20" width="60" height="60" rx="12" fill="${rgb(L.p)}" stroke="var(--line-2)" stroke-width="2"/><text x="${G * cs + 60}" y="100" text-anchor="middle" class="nw19-s">${L.name}</text>` : ""}</svg>`;
      qs("[data-n]", c).innerHTML = !S.t
        ? "Every hook starts a dull grey. Press <b>Hang 1 paint</b>."
        : mode === "coop"
          ? `<b>${L.name}</b> found its closest hook, and the hooks within ${rad.toFixed(1)} steps moved towards it too.`
          : `<b>${L.name}</b> moved only its own winning hook. The neighbours stayed put.`;
      qs("[data-t]", c).innerHTML =
        stat("Paints hung", `${S.t}`) +
        stat("Learning rate", eta.toFixed(2), "blue") +
        stat("Neighbourhood", mode === "coop" ? rad.toFixed(1) : "winner only", "amber") +
        stat("Paints with their own hook", `${used} of ${PAINTS.length}`, "teal");
      if (o.onStat) o.onStat({ steps: S.t, eta, rad, miss, used, mode });
    };
    qs("[data-c]", c).append(
      N.seg(
        [
          ["coop", "Neighbours move too"],
          ["solo", "Winner only"],
        ],
        mode,
        (v) => ((mode = v), reset(), draw()),
      ),
    );
    const run = (k) => {
      for (let i = 0; i < k && S.t < T; i++) step();
      draw();
    };
    qs("[data-a='1']", c).onclick = () => run(1);
    qs("[data-a='25']", c).onclick = () => run(25);
    qs("[data-a=all]", c).onclick = () => run(T);
    qs("[data-a=rs]", c).onclick = () => (reset(), draw());
    draw();
    return c;
  }

  // ---------- demo 2: a 5 by 5 map unfolding over a square ----------
  const U = 5,
    UT = 160;
  /** o: {title, onStat({steps, folds, start})} */
  function unfoldDemo(root, life, o = {}) {
    let start = "good",
      S;
    const reset = () => {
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
      S = { r, W, t: 0 };
    };
    const step = () => {
      const p = [S.r() * 2 - 1, S.r() * 2 - 1];
      let b = 0,
        bd = Infinity;
      S.W.forEach((w, i) => {
        const d = (w[0] - p[0]) ** 2 + (w[1] - p[1]) ** 2;
        if (d < bd) ((bd = d), (b = i));
      });
      const f = Math.max(0, 1 - S.t / UT),
        f2 = Math.max(0, 1 - S.t / (start === "good" ? UT : 30));
      const eta = 0.05 + 0.45 * f,
        rad = 0.5 + (U / 2) * f2;
      const bx = b % U,
        by = Math.floor(b / U);
      S.W.forEach((w, i) => {
        const g = Math.hypot((i % U) - bx, Math.floor(i / U) - by);
        if (g <= rad) {
          const h = Math.exp(-(g * g) / (2 * Math.max(rad, 0.5) ** 2));
          w[0] += eta * h * (p[0] - w[0]);
          w[1] += eta * h * (p[1] - w[1]);
        }
      });
      S.t++;
    };
    const folds = () => {
      let pos = 0,
        neg = 0;
      for (let y = 0; y < U - 1; y++)
        for (let x = 0; x < U - 1; x++) {
          const a = S.W[y * U + x],
            b = S.W[y * U + x + 1],
            d = S.W[(y + 1) * U + x];
          (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]) > 0 ? pos++ : neg++;
        }
      return Math.min(pos, neg);
    };
    reset();
    const c = card(
      root,
      o.title || "Unfold the map",
      `<div class="controls" data-c></div><div class="controls"><button class="btn primary" data-a="10">10 steps</button><button class="btn" data-a="40">40 steps</button><button class="btn ghost" data-a="rs">Start again</button></div><div data-p></div><p class="nw19-legend"><span class="nw19-k violet"></span>map node <span class="nw19-k faint"></span>training points (anywhere in the square)</p><div class="nw19-stats" data-t></div>`,
    );
    const pts = (() => {
      const r = rng(21);
      return Array.from({ length: 60 }, () => [r() * 2 - 1, r() * 2 - 1]);
    })();
    const X = (v) => 20 + ((v + 1) / 2) * 260,
      Y = (v) => 20 + ((1 - v) / 2) * 260;
    const draw = () => {
      const fo = folds();
      let lines = "";
      for (let y = 0; y < U; y++)
        for (let x = 0; x < U; x++) {
          const a = S.W[y * U + x];
          if (x < U - 1) {
            const b = S.W[y * U + x + 1];
            lines += `<line x1="${X(a[0])}" y1="${Y(a[1])}" x2="${X(b[0])}" y2="${Y(b[1])}" stroke="var(--violet)" stroke-width="2.5"/>`;
          }
          if (y < U - 1) {
            const b = S.W[(y + 1) * U + x];
            lines += `<line x1="${X(a[0])}" y1="${Y(a[1])}" x2="${X(b[0])}" y2="${Y(b[1])}" stroke="var(--violet)" stroke-width="2.5"/>`;
          }
        }
      qs("[data-p]", c).innerHTML =
        `<svg class="nw19-svg sq" viewBox="0 0 300 300" role="img" aria-label="A square from minus 1 to 1 with training points scattered across it, and a ${U} by ${U} map drawn as a net of nodes. After ${S.t} steps the net has ${fo ? `${fo} folded squares: a knot` : "no folds: it lies flat"}."><rect x="20" y="20" width="260" height="260" rx="6" fill="none" stroke="var(--line-2)" stroke-width="2"/>${pts.map(([x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="2.5" fill="var(--text-faint)"/>`).join("")}${lines}${S.W.map((w) => `<circle cx="${X(w[0])}" cy="${Y(w[1])}" r="5" fill="var(--violet)"/>`).join("")}</svg>`;
      qs("[data-t]", c).innerHTML =
        stat("Training steps", S.t) +
        stat("Folded squares", fo, fo ? "amber" : "teal") +
        stat("Start", start === "good" ? "small random" : "twisted, fast shrink", "blue");
      if (o.onStat) o.onStat({ steps: S.t, folds: fo, start });
    };
    qs("[data-c]", c).append(
      N.seg(
        [
          ["good", "Good start"],
          ["bad", "Bad start"],
        ],
        start,
        (v) => ((start = v), reset(), draw()),
      ),
    );
    const run = (k) => {
      for (let i = 0; i < k; i++) step();
      draw();
    };
    qs("[data-a='10']", c).onclick = () => run(10);
    qs("[data-a='40']", c).onclick = () => run(40);
    qs("[data-a=rs]", c).onclick = () => (reset(), draw());
    draw();
    return c;
  }

  Object.assign(sh, { C, pr, rng, card, stat, rgb, PAINTS, superFig, archFig, winnerFig, wallDemo, unfoldDemo });
})();
