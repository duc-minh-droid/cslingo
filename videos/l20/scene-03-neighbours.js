/* Lecture 20 video, scene 03-neighbours: the 5 x 5 automaton (L20.FIVE) with 'active' / 'inactive' tags; then two small
   neighbourhood grids: von Neumann (4 blue cells around a green centre) and Moore (8 blue cells); last, a 'wraps around'
   tag with an SVG arc from the right edge back to the left edge.
   Story: 0.4 grid, 3.4 state tags, 6.4 the two neighbourhoods, 9.6 wrap, 10.8 dimensions. */
VID.scene({
  kicker: "CELLS AND NEIGHBOURS",
  title: ["Who counts", "as a neighbour?"],
  dur: 13,
  caps: [
    [0.4, 3.2, "A cellular automaton is a grid of cells."],
    [3.4, 6.2, "Each cell has a few states, usually two: active or inactive."],
    [6.4, 9.4, "von Neumann neighbourhood: four cells. Moore: all eight."],
    [9.6, 12.7, "Lines, grids or cubes, and often the edges wrap around."],
  ],
  build(stage, V) {
    const { l13: L13, l18: L18, l20: L20, ramp } = V;
    const svg = V.l5.svg(stage, 936, 640);
    const five = L20.grid(svg, 20, 20, 5, 5, 76);
    const act = L13.tag(stage, { x: 20, y: 420, text: "active", tone: "purple", solid: true });
    const ina = L13.tag(stage, { x: 180, y: 420, text: "inactive", tone: "grey", solid: true });
    const z = () => Array.from({ length: 5 }, () => Array(5).fill(0));
    const vn = z(),
      mo = z();
    [
      [2, 1],
      [1, 2],
      [3, 2],
      [2, 3],
    ].forEach(([x, y]) => (vn[y][x] = 1));
    for (let y = 1; y <= 3; y++) for (let x = 1; x <= 3; x++) mo[y][x] = 1;
    vn[2][2] = mo[2][2] = 0;
    const gv = L20.grid(svg, 450, 30, 5, 5, 44);
    const gm = L20.grid(svg, 700, 30, 5, 5, 44);
    const lv = L13.label(stage, { x: 430, y: 260, w: 260, text: "von Neumann: 4", tone: "blue", bold: true });
    const lm = L13.label(stage, { x: 680, y: 260, w: 250, text: "Moore: 8", tone: "blue", bold: true });
    const arc = svg.appendChild(
      V.s("path", {
        d: "M 900 430 C 900 560, 470 560, 470 430",
        fill: "none",
        "stroke-width": 7,
        "stroke-linecap": "round",
      }),
    );
    arc.style.stroke = L13.tone("orange").c;
    const wrap = L13.tag(stage, { x: 560, y: 380, text: "edges wrap around", tone: "orange", solid: true });
    const dims = L13.tag(stage, { x: 480, y: 575, text: "1D, 2D, 3D and more", tone: "grey" });
    return (t) => {
      five.set(L20.FIVE, { k: ramp(t, 0.4, 0.9) });
      act.set({ k: ramp(t, 3.4, 3.8) });
      ina.set({ k: ramp(t, 3.8, 4.2) });
      gv.set(vn, { on: "blue", hl: [[2, 2, "green"]], k: ramp(t, 6.4, 6.9) });
      gm.set(mo, { on: "blue", hl: [[2, 2, "green"]], k: ramp(t, 7.4, 7.9) });
      lv.set({ k: ramp(t, 6.6, 7.0) });
      lm.set({ k: ramp(t, 7.6, 8.0) });
      arc.style.strokeDasharray = "700";
      arc.style.strokeDashoffset = (700 * (1 - ramp(t, 9.8, 10.6))).toFixed(1);
      L18.op(arc, ramp(t, 9.7, 9.8));
      wrap.set({ k: ramp(t, 9.6, 10.0) });
      dims.set({ k: ramp(t, 10.8, 11.2) });
    };
  },
});
