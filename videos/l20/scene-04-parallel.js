/* Lecture 20 video, scene 04-parallel: a one-line automaton (rows 3 and 4 of L20.ECA[90], cells 8..22 as 15 cells).
   Top row 'tick t'; a green ring marks one cell and blue rings its two neighbours, three arrows point to the cell below,
   which fills in; then ALL cells of the next row 'tick t + 1' appear at once; a 'system configuration' tag.
   Story: 0.4 top row, 3.4 one cell + neighbours, 6.4 the whole next row at once, 9.4 configuration tag. */
VID.scene({
  kicker: "RULES AND TICKS",
  title: ["Everybody moves", "at once"],
  dur: 13,
  caps: [
    [0.4, 3.2, "Time moves in ticks. Each tick, the rules update every cell."],
    [3.4, 6.2, "A cell's next state depends on itself and its neighbours."],
    [6.4, 9.2, "All cells change at once, from the same old configuration."],
    [9.4, 12.7, "Each tick's grid is one system configuration."],
  ],
  build(stage, V) {
    const { l13: L13, l20: L20, ramp } = V;
    const svg = V.l5.svg(stage, 936, 640);
    const A = L20.ECA[90][3].slice(8, 23),
      B = L20.ECA[90][4].slice(8, 23);
    const top = L20.grid(svg, 30, 80, 15, 1, 58);
    const bot = L20.grid(svg, 30, 330, 15, 1, 58);
    const lt = L13.label(stage, { x: 30, y: 20, w: 300, text: "tick t", tone: "purple", bold: true, align: "left" });
    const lb = L13.label(stage, {
      x: 30,
      y: 270,
      w: 300,
      text: "next tick",
      tone: "purple",
      bold: true,
      align: "left",
    });
    const arrows = [0, 1, 2].map(() => L13.arrow(svg, { tone: "blue", w: 6, head: 18 }));
    const all = L13.tag(stage, { x: 560, y: 190, text: "all cells at once", tone: "green", solid: true });
    const conf = L13.tag(stage, {
      x: 30,
      y: 450,
      text: "each row: a system configuration",
      tone: "orange",
      solid: true,
    });
    const C = 7;
    return (t) => {
      const scan = t >= 3.4 && t < 6.4;
      const ring = scan
        ? [
            [C, 0, "green"],
            [C - 1, 0, "blue"],
            [C + 1, 0, "blue"],
          ]
        : [];
      top.set([A], { hl: ring, k: ramp(t, 0.4, 0.9) });
      lt.set({ k: ramp(t, 0.5, 0.9) });
      arrows.forEach((a, i) =>
        a.set({ a: [30 + (C - 1 + i) * 58 + 25, 145], b: [30 + C * 58 + 25, 322], k: scan ? ramp(t, 3.8, 4.4) : 0 }),
      );
      const one = scan && t > 4.6;
      bot.set([B.map((v, i) => (t >= 6.4 || (one && i === C) ? v : 0))], {
        hl: one ? [[C, 0, "green"]] : [],
        k: ramp(t, 3.4, 3.8),
      });
      lb.set({ k: ramp(t, 3.5, 3.9) });
      all.set({ k: ramp(t, 6.4, 6.8) });
      conf.set({ k: ramp(t, 9.4, 9.8) });
    };
  },
});
