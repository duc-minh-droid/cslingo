/* Lecture 19 video, scene 08-unfold: left, a 5 x 5 net (L19.NET.good) unfolds over the square through the snapshots
   0, 10, 20, 40, 80, 160 (blended), with a step tile. Right, the bad start (L19.NET.bad): twisted at 0, still knotted at 160,
   a red 'knot: 6 folded squares' tag.
   Story: 0.4 good net bunched, 3.6-7.0 unfolds, 7.2 bad net twisted, 8.4-10.0 trains, 10.4 knot tag. */
VID.scene({
  kicker: "UNFOLDING AND KNOTS",
  title: ["The map spreads", "like a net"],
  dur: 14,
  caps: [
    [0.4, 3.4, "Now a 5 by 5 map learns points spread over a square."],
    [3.6, 7.0, "It starts bunched up, then unfolds: 10, 20, 40, 80, 160 steps."],
    [7.2, 10.2, "A twisted start with a fast-shrinking neighbourhood..."],
    [10.4, 13.7, "...ties a knot that never comes undone."],
  ],
  build(stage, V) {
    const { l13: L13, l18: L18, l19: L19, ramp } = V;
    const svg = V.l5.svg(stage, 936, 640);
    const good = L19.net(svg, 30, 30, 400);
    const bad = L19.net(svg, 506, 30, 400);
    const gl = L13.tag(stage, { x: 120, y: 450, text: "good start", tone: "green", solid: true });
    const bl = L13.tag(stage, { x: 620, y: 450, text: "bad start", tone: "orange", solid: true });
    const st = L18.tile(stage, { x: 120, y: 520, w: 220, h: 110, label: "steps", tone: "purple", fs: 40 });
    const knot = L13.tag(stage, { x: 540, y: 540, text: "knot: 6 folded squares", tone: "red", solid: true });
    const KEYS = [0, 10, 20, 40, 80, 160];
    const G = L19.NET.good,
      B = L19.NET.bad;
    return (t) => {
      const f = ramp(t, 3.6, 7.0, V.ease.linear || ((x) => x)) * (KEYS.length - 1);
      const j = Math.min(KEYS.length - 2, Math.floor(f));
      good.set(L19.mix(G[KEYS[j]], G[KEYS[j + 1]], Math.min(1, f - j)), ramp(t, 0.4, 0.9), "purple");
      gl.set({ k: ramp(t, 0.6, 1.0) });
      st.set({ k: ramp(t, 3.6, 4.0), text: String(KEYS[Math.min(KEYS.length - 1, Math.round(f))]) });
      bad.set(L19.mix(B[0], B[160], ramp(t, 8.4, 10.0, V.ease.inOut)), ramp(t, 7.2, 7.7), t >= 10.4 ? "red" : "purple");
      bl.set({ k: ramp(t, 7.4, 7.8) });
      knot.set({ k: ramp(t, 10.4, 10.8) });
    };
  },
});
