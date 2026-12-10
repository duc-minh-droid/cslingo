/* Lecture 17 (ds-17) · scene 7 (THE BOTTLENECK MOVES): three serving stages; the slowest sets the pace; double it and
   the limit moves (lesson 17.5, D17.PIPE). Bars run 0 to 320 answers a second over 560 px; the dashed orange line is the
   demand of 200.
   Story (local seconds): 0.4 bars grow to 150, 100, 60, the slowest turns red, rate tag '60 answers/s'; at 3.0, 6.0, 9.0
   and 12.0 the red bar doubles over 0.8 s, then the new slowest bar turns red and the rate tag updates (100, 120, 150,
   200); 12.8 the rate tag turns green with 'demand met'. */
(function () {
  const V = window.VID;
  const D4 = V.d4;
  const D17 = V.d17;
  const { ramp, lerp, flash, ease: E } = V;
  const P = D17.PIPE;
  const S = P.steps;
  D17.same(
    "scene 7 rates",
    S.map((s) => s.rate),
    [60, 100, 120, 150, 200],
  );
  const AT = [3.0, 6.0, 9.0, 12.0];
  const X0 = 250;
  const W = 560;
  const MAX = 320;
  const X = (v) => X0 + (v / MAX) * W;
  const TONES = ["blue", "purple", "purple"];

  V.scene({
    kicker: "THE BOTTLENECK MOVES",
    title: ["The slowest stage", "sets the pace"],
    dur: 16,
    caps: [
      [0.4, 2.8, `The slowest stage sets the pace: ${S[0].rate} answers a second.`],
      [3.0, 5.8, `Double the accelerators: now memory limits us, at ${S[1].rate}.`],
      [6.0, 8.8, `Double the memory: the accelerators again, at ${S[2].rate}.`],
      [9.0, 11.8, `Double them: now the data feed, at ${S[3].rate}.`],
      [12.0, 15.6, `Double the feed: ${S[4].rate} a second. The bottleneck kept moving.`],
    ],
    build(stage) {
      const svg = D4.svg(stage);
      const line = V.s("line", {
        x1: X(P.demand),
        x2: X(P.demand),
        y1: 150,
        y2: 470,
        stroke: D4.tone("orange").c,
        "stroke-width": 5,
        "stroke-dasharray": "14 10",
      });
      svg.append(line);
      const dem = D4.tag(stage, { x: X(P.demand), y: 500, text: `demand: ${P.demand}/s`, tone: "orange", fs: 28 });
      const rows = P.names.map((name, i) => {
        const y = 190 + i * 100;
        return {
          label: D4.label(stage, { x: X0 - 20, y, text: name, anchor: "r", fs: 30 }),
          bar: D4.bar(stage, { x: X0, y: y - 26, w: W, h: 52, tone: TONES[i] }),
          val: D4.tag(stage, { text: "", tone: "grey", fs: 28, anchor: "l" }),
          y,
        };
      });
      const rate = D4.tag(stage, { x: 468, y: 90, text: "", tone: "red", solid: true, fs: 34 });
      return (t) => {
        let step = 0;
        while (step < AT.length && t >= AT[step]) step++;
        const prev = S[Math.max(0, step - 1)];
        const cur = S[step];
        const k = step ? ramp(t, AT[step - 1], AT[step - 1] + 0.8, E.inOut) : 1;
        const grow = ramp(t, 0.4, 1.4, E.out);
        const settled = !step || k >= 1;
        V.show(line, ramp(t, 1.0, 1.4));
        dem.set({ k: ramp(t, 1.0, 1.4) });
        rows.forEach((r, i) => {
          const v = lerp(prev.caps[i], cur.caps[i], k) * grow;
          const red = settled && cur.slow === i && grow >= 1 && cur.rate < P.demand;
          r.label.set({ k: ramp(t, 0.2, 0.6) });
          r.bar.set({ k: v / MAX, tone: red ? "red" : TONES[i] });
          r.val.set({
            k: grow >= 1 ? 1 : 0,
            text: `${Math.round(v)}/s`,
            x: X(v) + 14,
            y: r.y,
            tone: red ? "red" : "grey",
          });
        });
        const met = cur.rate >= P.demand && settled;
        rate.set({
          k: ramp(t, 1.4, 1.8),
          text: met ? `${cur.rate} answers/s: demand met` : `${settled ? cur.rate : prev.rate} answers/s`,
          tone: met ? "green" : "red",
          s: 1 + 0.1 * AT.reduce((a, at) => a + flash(t, at + 0.8, at + 1.1), 0),
        });
      };
    },
  });
})();
