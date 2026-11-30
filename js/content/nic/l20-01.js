/* l20-01: Lecture 20 (artificial life and cellular automata): shared helpers (quick checks, predicts), static figures and the three demos (elementary CA, Game of Life, cave generator). Lessons are in l20-02.js and l20-03.js, the workshop in l20-workshop.js. Running example: Juniper builds a little game, Moss Caves, out of cellular automata. */
(function () {
  const N = NIC;
  const { el, qs, qsa } = N;
  const sh = (NIC.shared.nicL20 = NIC.shared.nicL20 || {});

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
    const c = el(`<div class="card nw20-demo"><div class="card-head"><h2>${title}</h2></div>${inner}</div>`);
    root.appendChild(c);
    return c;
  };
  const stat = (lab, v, c = "") => `<div class="nw20-stat ${c}"><small>${lab}</small><b>${v}</b></div>`;

  /** A grid of cells as SVG. g: array of rows of 0/1; opts: {cs, on, off, hl: [[x,y,colour]], label} */
  const gridSvg = (
    g,
    { cs = 22, on = "violet", off = "line", hl = [], label = "A grid of cells", tap = false } = {},
  ) => {
    const h = g.length,
      w = g[0].length;
    return `<svg class="nw20-svg" viewBox="0 0 ${w * cs + 4} ${h * cs + 4}" role="img" aria-label="${label}">${g
      .map((row, y) =>
        row
          .map((v, x) => {
            const mark = hl.find(([a, b]) => a === x && b === y);
            return `<rect ${tap ? `data-x="${x}" data-y="${y}" ` : ""}x="${x * cs + 3}" y="${y * cs + 3}" width="${cs - 3}" height="${cs - 3}" rx="${Math.max(2, cs / 6)}" fill="var(--${v ? on : off})" fill-opacity="${v ? 0.9 : 0.45}"${mark ? ` stroke="var(--${mark[2]})" stroke-width="3"` : ""}/>`;
          })
          .join(""),
      )
      .join("")}</svg>`;
  };

  // ---------- static figures ----------
  /** The 5 by 5 automaton from the slides: some cells active, some inactive. */
  const fiveFig = () =>
    gridSvg(
      [
        [0, 1, 0, 0, 0],
        [0, 0, 1, 1, 0],
        [1, 0, 0, 1, 0],
        [0, 1, 1, 0, 0],
        [0, 0, 0, 1, 1],
      ],
      { cs: 40, label: "A 5 by 5 grid of cells. Violet cells are active, pale cells are inactive." },
    );

  /** von Neumann (4 neighbours) beside Moore (8 neighbours). */
  const hoodFig = () => {
    const g = () => Array.from({ length: 5 }, () => Array(5).fill(0));
    const vn = g(),
      mo = g();
    [
      [2, 1],
      [1, 2],
      [3, 2],
      [2, 3],
    ].forEach(([x, y]) => (vn[y][x] = 1));
    for (let y = 1; y <= 3; y++) for (let x = 1; x <= 3; x++) mo[y][x] = 1;
    vn[2][2] = mo[2][2] = 0;
    return `<div class="nw20-pair"><figure>${gridSvg(vn, { cs: 32, on: "teal", hl: [[2, 2, "amber"]], label: "von Neumann neighbourhood: the 4 cells up, down, left and right of the amber centre cell." })}<figcaption>von Neumann: 4</figcaption></figure><figure>${gridSvg(mo, { cs: 32, on: "teal", hl: [[2, 2, "amber"]], label: "Moore neighbourhood: all 8 cells around the amber centre cell, diagonals included." })}<figcaption>Moore: 8</figcaption></figure></div>`;
  };

  // ---------- CA engines ----------
  const ecaNext = (row, rule) =>
    row.map((_, i) => {
      const n = row.length,
        k = (row[(i - 1 + n) % n] << 2) | (row[i] << 1) | row[(i + 1) % n];
      return (rule >> k) & 1;
    });
  const lifeNext = (g) => {
    const h = g.length,
      w = g[0].length;
    return g.map((row, y) =>
      row.map((v, x) => {
        let n = 0;
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) if (dx || dy) n += g[(y + dy + h) % h][(x + dx + w) % w];
        return v ? +(n === 2 || n === 3) : +(n === 3);
      }),
    );
  };
  /** Cave rule: T = rock cells in the 3 by 3 block around a cell (itself included, outside the map counts as rock); rock if T >= 5. */
  const caveNext = (g) => {
    const h = g.length,
      w = g[0].length;
    return g.map((row, y) =>
      row.map((v, x) => {
        let t = 0;
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) {
            const yy = y + dy,
              xx = x + dx;
            t += yy < 0 || xx < 0 || yy >= h || xx >= w ? 1 : g[yy][xx];
          }
        return +(t >= 5);
      }),
    );
  };

  // ---------- demo 1: elementary CA (one row, eight patterns) ----------
  const EW = 31,
    EH = 16;
  /** o: {title, onStat({rule})} */
  function ecaDemo(root, life, o = {}) {
    let rule = o.rule ?? 90;
    const c = card(
      root,
      o.title || "One row, eight patterns",
      `<p class="nw20-note">Tap a pattern to flip what the middle cell becomes next.</p><div class="nw20-rules" data-r></div><div class="controls" data-c></div><div data-p></div><div class="nw20-stats" data-t></div>`,
    );
    const pat = (k) => [4, 2, 1].map((b) => `<i class="${k & b ? "on" : ""}"></i>`).join("");
    const draw = () => {
      qs("[data-r]", c).innerHTML = [7, 6, 5, 4, 3, 2, 1, 0]
        .map(
          (k) =>
            `<button class="nw20-rule" data-k="${k}" aria-label="Pattern ${[4, 2, 1].map((b) => (k & b ? "on" : "off")).join(" ")} becomes ${(rule >> k) & 1 ? "on" : "off"}"><span>${pat(k)}</span><span><i class="${(rule >> k) & 1 ? "on" : ""}"></i></span></button>`,
        )
        .join("");
      qsa("[data-k]", c).forEach((b) => (b.onclick = () => ((rule ^= 1 << +b.dataset.k), draw())));
      let row = Array(EW).fill(0);
      row[(EW - 1) / 2] = 1;
      const rows = [row];
      for (let t = 1; t < EH; t++) rows.push((row = ecaNext(row, rule)));
      qs("[data-p]", c).innerHTML = gridSvg(rows, {
        cs: 14,
        label: `Rule ${rule}: ${EH} rows, one per timestep, starting from a single active cell in the middle. ${rows[EH - 1].reduce((a, b) => a + b, 0)} cells are active in the last row.`,
      });
      qs("[data-t]", c).innerHTML =
        stat("Rule number", rule, "violet") +
        stat(
          "Active cells, last row",
          rows[EH - 1].reduce((a, b) => a + b, 0),
        );
      if (o.onStat) o.onStat({ rule });
    };
    qs("[data-c]", c).append(
      N.seg(
        [
          ["90", "Rule 90"],
          ["30", "Rule 30"],
          ["110", "Rule 110"],
          ["4", "Rule 4"],
        ],
        String(rule),
        (v) => ((rule = +v), draw()),
      ),
    );
    draw();
    return c;
  }

  // ---------- demo 2: Conway's Game of Life ----------
  const LW = 14,
    LH = 12;
  const PRESETS = {
    blinker: [
      [6, 5],
      [7, 5],
      [8, 5],
    ],
    glider: [
      [2, 1],
      [3, 2],
      [1, 3],
      [2, 3],
      [3, 3],
    ],
    block: [
      [6, 5],
      [7, 5],
      [6, 6],
      [7, 6],
    ],
  };
  /** o: {title, onStat({gen, alive, preset, edited})} */
  function lifeDemo(root, life, o = {}) {
    let preset = "glider",
      g,
      gen = 0,
      edited = false;
    const reset = () => {
      g = Array.from({ length: LH }, () => Array(LW).fill(0));
      if (preset === "random") {
        const r = rng(17);
        g = g.map((row) => row.map(() => +(r() < 0.3)));
      } else PRESETS[preset].forEach(([x, y]) => (g[y][x] = 1));
      gen = 0;
      edited = false;
    };
    reset();
    const c = card(
      root,
      o.title || "Juniper's moss garden",
      `<div class="controls" data-c></div><div class="controls"><button class="btn primary" data-a="1">Next generation</button><button class="btn" data-a="10">10 generations</button><button class="btn ghost" data-a="rs">Start again</button></div><div data-p></div><p class="nw20-legend"><span class="nw20-k violet"></span>moss (on) <span class="nw20-k line"></span>bare (off): tap a cell to flip it</p><div class="nw20-stats" data-t></div>`,
    );
    const draw = () => {
      const alive = g.flat().reduce((a, b) => a + b, 0);
      qs("[data-p]", c).innerHTML = gridSvg(g, {
        cs: 26,
        tap: true,
        label: `Generation ${gen}: ${alive} cells of moss on a ${LW} by ${LH} grid that wraps round at the edges.`,
      });
      qsa("[data-x]", c).forEach(
        (r) =>
          (r.onclick = () => {
            g[+r.dataset.y][+r.dataset.x] ^= 1;
            edited = true;
            draw();
          }),
      );
      qs("[data-t]", c).innerHTML = stat("Generation", gen) + stat("Cells on", alive, "violet");
      if (o.onStat) o.onStat({ gen, alive, preset, edited });
    };
    const run = (k) => {
      for (let i = 0; i < k; i++) g = lifeNext(g);
      gen += k;
      draw();
    };
    qs("[data-c]", c).append(
      N.seg(
        [
          ["glider", "Glider"],
          ["blinker", "Blinker"],
          ["block", "Block"],
          ["random", "Random"],
        ],
        preset,
        (v) => ((preset = v), reset(), draw()),
      ),
    );
    qs("[data-a='1']", c).onclick = () => run(1);
    qs("[data-a='10']", c).onclick = () => run(10);
    qs("[data-a=rs]", c).onclick = () => (reset(), draw());
    draw();
    return c;
  }

  // ---------- demo 3: cave levels (Johnson, Yannakakis and Togelius style rule) ----------
  const CW = 30,
    CH = 18;
  /** o: {title, onStat({steps, rock, changed})} */
  function caveDemo(root, life, o = {}) {
    let seed = 4,
      fill = 45,
      g,
      steps = 0,
      changed = 0;
    const reset = () => {
      const r = rng(seed);
      g = Array.from({ length: CH }, () => Array.from({ length: CW }, () => +(r() * 100 < fill)));
      steps = 0;
      changed = 0;
    };
    reset();
    const c = card(
      root,
      o.title || "Carve a cave",
      `<div class="controls" data-c></div><div class="controls"><button class="btn primary" data-a="1">Apply the rule once</button><button class="btn" data-a="4">Apply 4 times</button><button class="btn ghost" data-a="new">New random map</button></div><div data-p></div><p class="nw20-legend"><span class="nw20-k amber"></span>rock <span class="nw20-k line"></span>floor. Rule: rock if T ≥ 5, where T counts rock in the 3 by 3 block</p><div class="nw20-stats" data-t></div>`,
    );
    const sl = N.slider("Rock to start", 35, 60, 5, fill, (v) => `${v}%`);
    qs("[data-c]", c).append(sl);
    const draw = () => {
      const rock = Math.round((g.flat().reduce((a, b) => a + b, 0) / (CW * CH)) * 100);
      qs("[data-p]", c).innerHTML = gridSvg(g, {
        cs: 14,
        on: "amber",
        off: "line",
        label: `A ${CW} by ${CH} cave map after ${steps} rule steps: ${rock}% rock. ${changed} cells changed in the last step.`,
      });
      qs("[data-t]", c).innerHTML =
        stat("Rule steps", steps) +
        stat("Rock", `${rock}%`, "amber") +
        stat("Cells changed last step", steps ? changed : "–", "teal");
      if (o.onStat) o.onStat({ steps, rock, changed });
    };
    const run = (k) => {
      for (let i = 0; i < k; i++) {
        const nx = caveNext(g),
          old = g.flat();
        changed = nx.flat().filter((v, j) => v !== old[j]).length;
        g = nx;
        steps++;
      }
      draw();
    };
    sl.onInput((v) => ((fill = v), reset(), draw()));
    qs("[data-a='1']", c).onclick = () => run(1);
    qs("[data-a='4']", c).onclick = () => run(4);
    qs("[data-a=new]", c).onclick = () => ((seed += 7), reset(), draw());
    draw();
    return c;
  }

  Object.assign(sh, {
    C,
    pr,
    rng,
    card,
    stat,
    gridSvg,
    fiveFig,
    hoodFig,
    ecaNext,
    lifeNext,
    caveNext,
    ecaDemo,
    lifeDemo,
    caveDemo,
  });
})();
