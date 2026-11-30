/* Lecture 20 · Artificial life and cellular automata: data and one drawing piece (VID.l20, short name L20). Needs
   l5/common.js, l13/common*.js and l18/common*.js first (reuses L18.same, L18.rect, L18.op, L18.paint).
   The app's kernels (js/content/nic/l20-01.js: ecaNext, lifeNext, caveNext, the glider and blinker presets, the cave demo
   with seed 4 and 45% rock) are ported line for line, run ONCE at load, and the numbers the scenes show are ASSERTED.

   COLOUR ROLES: purple = active / on cells; green = the cell being looked at and good outcomes; blue = neighbours;
   orange = rock (caves) and attention; red = fire, problems; grey = off / inactive.

   L20.FIVE                    the 5 x 5 automaton from lesson 20.1
   L20.ECA[rule] -> rows       31 wide, 16 rows, from one active cell (rules 0, 30, 90, 110)
   L20.GLIDER[g] / L20.BLINK[g]   Game of Life on the 14 x 12 torus, generations 0..8 (glider) and 0..2 (blinker)
   L20.CAVE[s]                 the 30 x 18 cave map after s = 0..4 rule passes; L20.ROCK(g) -> % rock
   L20.grid(svg, x, y, cols, rows, cs) -> {set(g, {on: "purple", off: "grey", hl: [[x, y, tone]], k})} */
(function () {
  const V = window.VID;
  const L18 = V.l18;
  const L20 = (V.l20 = V.l20 || {});
  const same = (got, want, what) => L18.same(got, want, `l20: ${what}`);
  const rng = L18.rng;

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

  const FIVE = [
    [0, 1, 0, 0, 0],
    [0, 0, 1, 1, 0],
    [1, 0, 0, 1, 0],
    [0, 1, 1, 0, 0],
    [0, 0, 0, 1, 1],
  ];
  const ECA = {};
  [0, 30, 90, 110].forEach((rule) => {
    let row = Array(31).fill(0);
    row[15] = 1;
    const rows = [row];
    for (let t = 1; t < 16; t++) rows.push((row = ecaNext(row, rule)));
    ECA[rule] = rows;
  });
  const life = (cells, n) => {
    let g = Array.from({ length: 12 }, () => Array(14).fill(0));
    cells.forEach(([x, y]) => (g[y][x] = 1));
    const out = [g];
    for (let i = 0; i < n; i++) out.push((g = lifeNext(g)));
    return out;
  };
  const GLIDER = life(
    [
      [2, 1],
      [3, 2],
      [1, 3],
      [2, 3],
      [3, 3],
    ],
    8,
  );
  const BLINK = life(
    [
      [6, 5],
      [7, 5],
      [8, 5],
    ],
    2,
  );
  const CAVE = (() => {
    const r = rng(4);
    let g = Array.from({ length: 18 }, () => Array.from({ length: 30 }, () => +(r() * 100 < 45)));
    const out = [g];
    for (let s = 0; s < 4; s++) out.push((g = caveNext(g)));
    return out;
  })();
  const count = (g) => g.flat().reduce((a, b) => a + b, 0);
  const ROCK = (g) => Math.round((count(g) / (g.length * g[0].length)) * 100);
  const key = (g) => g.map((r) => r.join("")).join("/");

  // ---------- asserts ----------
  same(count(FIVE), 9, "the 5 x 5 automaton has 9 active cells");
  same(
    [0, 30, 90, 110].map((r) => count(ECA[r][15])),
    [0, count(ECA[30][15]), 16, count(ECA[110][15])],
    "rule 90 has 16 active cells in the last row, rule 0 none",
  );
  same(
    GLIDER.map(count).every((c) => c === 5),
    true,
    "the glider keeps 5 cells",
  );
  same(
    key(GLIDER[4]),
    key(
      GLIDER[0].map((_, y) =>
        GLIDER[0][(y - 1 + 12) % 12].map((_, x) => GLIDER[0][(y - 1 + 12) % 12][(x - 1 + 14) % 14]),
      ),
    ),
    "after 4 generations the glider is the same shape one square down and right",
  );
  same(key(BLINK[2]), key(BLINK[0]), "the blinker repeats every 2 generations");
  same(CAVE.map(ROCK), [45, 46, 47, 48, 49], "cave: 45% rock, 49% after 4 passes");

  // ---------- drawing ----------
  L20.grid = (svg, x, y, cols, rows, cs) => {
    const cells = [];
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++)
        cells.push(
          L18.rect(svg, {
            x: x + i * cs,
            y: y + j * cs,
            w: cs - Math.max(2, cs / 9),
            h: cs - Math.max(2, cs / 9),
            rx: Math.max(2, cs / 5),
            tone: "grey",
            fill: "dim",
            sw: cs > 24 ? 3 : 1,
          }),
        );
    return {
      cells,
      set(g, { on = "purple", off = "grey", hl = [], k = 1 } = {}) {
        cells.forEach((c, n) => {
          const i = n % cols,
            j = Math.floor(n / cols);
          const v = g[j] && g[j][i];
          const m = hl.find(([a, b]) => a === i && b === j);
          if (m) L18.paint(c, m[2], v ? "c" : "dim");
          else L18.paint(c, v ? on : off, v ? "c" : "dim");
          c.setAttribute("stroke-width", m ? 6 : cs > 24 ? 3 : 1);
          L18.op(c, k);
        });
      },
    };
  };

  Object.assign(L20, { same, FIVE, ECA, GLIDER, BLINK, CAVE, ROCK, ecaNext, lifeNext, caveNext });
})();
