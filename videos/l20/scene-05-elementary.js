/* Lecture 20 video, scene 05-elementary: Wolfram's elementary CA. Eight pattern cards (three cells over one output cell,
   rule 90: outputs 0 1 0 1 1 0 1 0 for patterns 111 .. 000) pop in on the left top; then a 31 x 16 grid draws rule 90
   (L20.ECA[90]) row by row; then a big '256 rules' tile.
   Story: 0.4 'one row, two states' tags, 3.6 the eight patterns, 6.8-10.2 rows, 10.4 the 256 tile. */
VID.scene({
  kicker: "WOLFRAM'S ELEMENTARY CA",
  title: ["Eight patterns,", "256 rules"],
  dur: 14,
  caps: [
    [0.4, 3.4, "Wolfram's elementary CA: one row, two states, nearest neighbours."],
    [3.6, 6.6, "Three cells make 8 patterns; each pattern says on or off next."],
    [6.8, 10.2, "Rule 90, row after row, draws triangles inside triangles."],
    [10.4, 13.7, "Eight on-or-off choices: 256 rules in all."],
  ],
  build(stage, V) {
    const { l13: L13, l18: L18, l20: L20, ramp } = V;
    const svg = V.l5.svg(stage, 936, 640);
    const tags = ["one row", "two states", "nearest neighbours"].map((s, i) =>
      L13.tag(stage, { x: [20, 200, 420][i], y: 20, text: s, tone: "blue", solid: true }),
    );
    const PATS = [7, 6, 5, 4, 3, 2, 1, 0];
    const pats = PATS.map((k, i) => {
      const x = 20 + i * 113;
      const top = [4, 2, 1].map((b, j) =>
        L18.rect(svg, {
          x: x + j * 30,
          y: 100,
          w: 26,
          h: 26,
          rx: 5,
          tone: k & b ? "purple" : "grey",
          fill: k & b ? "c" : "dim",
          sw: 2,
        }),
      );
      const on = (90 >> k) & 1;
      const out = L18.rect(svg, {
        x: x + 30,
        y: 134,
        w: 26,
        h: 26,
        rx: 5,
        tone: on ? "green" : "grey",
        fill: on ? "c" : "dim",
        sw: 2,
      });
      return top.concat(out);
    });
    const g = L20.grid(svg, 180, 190, 31, 16, 18);
    const lab = L13.label(stage, { x: 20, y: 300, w: 150, text: "rule 90", tone: "purple", bold: true });
    const big = L18.tile(stage, { x: 20, y: 400, w: 150, h: 150, label: "rules", tone: "orange", fs: 56 });
    return (t) => {
      tags.forEach((g2, i) => g2.set({ k: ramp(t, 0.4 + 0.4 * i, 0.8 + 0.4 * i) }));
      pats.forEach((p, i) => p.forEach((r) => L18.op(r, ramp(t, 3.6 + 0.2 * i, 3.9 + 0.2 * i))));
      const shown = Math.floor(16 * ramp(t, 6.8, 10.2, (x) => x));
      g.set(
        L20.ECA[90].map((r, j) => (j < shown ? r : r.map(() => 0))),
        { k: ramp(t, 6.6, 7.0) },
      );
      lab.set({ k: ramp(t, 6.8, 7.2) });
      big.set({ k: ramp(t, 10.4, 10.9), text: "256" });
    };
  },
});
