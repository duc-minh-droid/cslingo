/* Lecture 19 video, scene 04-wiring: three blue input nodes (red, green, blue) on the left, a 3 x 3 map of hooks on the
   right; 27 weighted lines draw in, input by input. Then one hook (centre) is lifted out: its three weights 0.8 / 0.3 / 0.2
   appear as chips and the hook fills with that colour. Last, a grey card: no backpropagation, competition + co-operation.
   Story: 0.4 inputs, 3.2 lines (3.2-5.6), 6.2 weights, 9.2 card. */
VID.scene({
  kicker: "HOW A SOM IS WIRED",
  title: ["One input per feature,", "every hook connected"],
  dur: 12,
  caps: [
    [0.4, 3.0, "One input node per feature: red, green and blue."],
    [3.2, 6.0, "Every input connects to every map node by a weight."],
    [6.2, 9.0, "So each hook carries three weights: its own colour."],
    [9.2, 11.7, "No backpropagation here: just competition and co-operation."],
  ],
  build(stage, V) {
    const { l13: L13, l18: L18, l19: L19, ramp } = V;
    const svg = V.l5.svg(stage, 936, 640);
    const IN = [110, 250, 390];
    const MAP = [];
    for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) MAP.push([470 + x * 120, 80 + y * 120]);
    const lines = IN.map((iy) => MAP.map(([mx, my]) => L18.line(svg, [130, iy], [mx, my + 40], "grey", 3)));
    const ins = IN.map((y) => L18.circ(svg, 100, y, 46, "blue", "dim"));
    const hooks = MAP.map(([x, y]) =>
      L18.rect(svg, { x, y, w: 80, h: 80, rx: 16, tone: "purple", fill: "dim", sw: 5 }),
    );
    const inL = ["red", "green", "blue"].map((s, i) =>
      L13.label(stage, { x: 40, y: IN[i] - 20, w: 120, text: s, tone: "blue", bold: true }),
    );
    const W = [0.8, 0.3, 0.2];
    const chips = W.map((w, i) =>
      L13.chip(stage, {
        x: 180 + i * 110,
        y: 520,
        w: 96,
        h: 70,
        text: w.toFixed(1),
        tone: ["red", "green", "blue"][i],
        fs: 36,
      }),
    );
    const per = L13.tag(stage, { x: 40, y: 450, text: "one weight per feature", tone: "purple", solid: true });
    const no = L18.card(stage, {
      x: 500,
      y: 510,
      w: 420,
      h: 110,
      tone: "grey",
      text: "no backpropagation:\ncompete, then co-operate",
    });
    return (t) => {
      ins.forEach((c, i) =>
        V.place(c, {
          s: 0.6 + 0.4 * ramp(t, 0.4 + 0.3 * i, 0.8 + 0.3 * i, V.ease.back),
          o: ramp(t, 0.4 + 0.3 * i, 0.6 + 0.3 * i),
        }),
      );
      inL.forEach((l, i) => l.set({ k: ramp(t, 0.6 + 0.3 * i, 1.0 + 0.3 * i) }));
      hooks.forEach((h, i) => {
        V.place(h, { o: ramp(t, 1.4 + 0.08 * i, 1.8 + 0.08 * i) });
        const lit = i === 4 && t >= 6.2;
        h.style.fill = lit ? L19.rgb(W) : V.l13.tone("purple").dim;
        h.setAttribute("stroke-width", lit ? 9 : 5);
      });
      lines.forEach((row, i) =>
        row.forEach((l, j) => L18.op(l, ramp(t, 3.2 + 0.8 * i + 0.06 * j, 3.5 + 0.8 * i + 0.06 * j))),
      );
      chips.forEach((c, i) => c.set({ k: ramp(t, 6.4 + 0.3 * i, 6.8 + 0.3 * i), solid: true }));
      per.set({ k: ramp(t, 7.4, 7.8) });
      no.set({ k: ramp(t, 9.2, 9.7) });
    };
  },
});
