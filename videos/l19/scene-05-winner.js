/* Lecture 19 video, scene 05-winner: a deep red paint (left) against four hooks A..D (L19.WIN). Grey lines draw to each hook,
   distance chips appear one by one (0.15, then the far ones), hook A turns green with a ring, then a green 'BMU' tag.
   Story: 0.4 paint + hooks, 3.2 lines and distances, 6.4 A wins, 9.2 BMU tag. */
VID.scene({
  kicker: "COMPETITION",
  title: ["Which hook", "is closest?"],
  dur: 12,
  caps: [
    [0.4, 3.0, "A deep red paint arrives. Every hook competes for it."],
    [3.2, 6.2, "Each hook measures its Euclidean distance to the paint."],
    [6.4, 9.0, "Hook A is closest: 0.15."],
    [9.2, 11.7, "The winner is the best matching unit, the BMU."],
  ],
  build(stage, V) {
    const { l13: L13, l18: L18, l19: L19, ramp } = V;
    const svg = V.l5.svg(stage, 936, 640);
    const { paint, hooks } = L19.WIN;
    const HY = [60, 200, 340, 480];
    const lines = HY.map((y) => L18.line(svg, [220, 320], [560, y + 50], "grey", 5));
    const sw = L18.rect(svg, { x: 40, y: 230, w: 180, h: 180, rx: 26, tone: "grey", fill: "dim", sw: 5 });
    sw.style.fill = L19.rgb(paint);
    const hk = hooks.map(([, w], i) => {
      const r = L18.rect(svg, { x: 560, y: HY[i], w: 100, h: 100, rx: 18, tone: "grey", fill: "dim", sw: 5 });
      r.style.fill = L19.rgb(w);
      return r;
    });
    const names = hooks.map(([n], i) =>
      L13.label(stage, { x: 670, y: HY[i] + 30, w: 60, text: n, tone: "grey", bold: true, fs: 36 }),
    );
    const ds = hooks.map(([, , d], i) =>
      L13.chip(stage, { x: 750, y: HY[i] + 14, w: 140, h: 72, text: d.toFixed(2), tone: i ? "grey" : "green", fs: 36 }),
    );
    const pl = L13.label(stage, { x: 30, y: 430, w: 200, text: "new paint", tone: "grey" });
    const bmu = L13.tag(stage, { x: 40, y: 540, text: "BMU: best matching unit", tone: "green", solid: true });
    return (t) => {
      V.place(sw, { s: 0.6 + 0.4 * ramp(t, 0.4, 0.8, V.ease.back), o: ramp(t, 0.4, 0.6) });
      pl.set({ k: ramp(t, 0.6, 1.0) });
      hk.forEach((h, i) => V.place(h, { o: ramp(t, 1.0 + 0.3 * i, 1.4 + 0.3 * i) }));
      names.forEach((n, i) =>
        n.set({ k: ramp(t, 1.1 + 0.3 * i, 1.5 + 0.3 * i), tone: i === 0 && t >= 6.4 ? "green" : "grey" }),
      );
      const win = ramp(t, 6.4, 6.8);
      lines.forEach((l, i) => {
        L18.op(l, ramp(t, 3.2 + 0.5 * i, 3.6 + 0.5 * i) * (i ? 1 - 0.6 * win : 1));
        l.style.stroke = i === 0 && win > 0 ? V.l13.tone("green").c : "var(--line-2)";
        l.setAttribute("stroke-width", i === 0 && win > 0 ? 9 : 5);
      });
      hk[0].style.stroke = win > 0 ? V.l13.tone("green").c : "var(--line-2)";
      hk[0].setAttribute("stroke-width", win > 0 ? 10 : 5);
      ds.forEach((c, i) =>
        c.set({
          k: ramp(t, 3.6 + 0.5 * i, 4.0 + 0.5 * i),
          solid: i === 0 && win > 0,
          bump: i === 0 ? V.flash(t, 6.4, 7.0) : 0,
        }),
      );
      bmu.set({ k: ramp(t, 9.2, 9.6) });
    };
  },
});
