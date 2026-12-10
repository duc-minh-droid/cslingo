/* Lecture 17 (ds-17) · scene 9 (MEASURE THE WHOLE SYSTEM): impact per use times number of uses, the rebound, and the
   rest of the footprint (lesson 17.6, D17.REB).
   Row (y 140): box 'per answer' (blue), label 'times', box 'answers a day' (orange), label 'is', result box (orange).
   Story (local seconds): 0.4-1.6 the row builds: 0.5 Wh, 2 million, 1,000 kWh; 3.4 the per-answer box turns green and
   reads 0.25 Wh, the result 500 kWh (green); 6.4 the answers box reads 6 million and pulses, the result 1,500 kWh turns
   red, tag 'cheaper answers, more use'; 9.4 / 9.8 / 10.2 three grey boxes 'training', 'idle capacity', 'hardware life
   cycle' under the label 'also count'; 11.8 the green tag 'the smallest system that does the job'. */
(function () {
  const V = window.VID;
  const D4 = V.d4;
  const D16 = V.d16;
  const D17 = V.d17;
  const R = D17.REB;
  const { ramp, flash } = V;
  D17.same("scene 9 kWh", [R.base, R.eff, R.more], [1000, 500, 1500]);
  const Y = 130;

  V.scene({
    kicker: "MEASURE THE WHOLE SYSTEM",
    title: ["Per use, times", "number of uses"],
    dur: 14,
    caps: [
      [0.4, 3.2, "Impact per use, times the number of uses."],
      [3.4, 6.2, `Twice as efficient: ${D17.group(R.eff)} kWh a day.`],
      [6.4, 9.2, `Cheaper answers, so use triples: ${D17.group(R.more)} kWh.`],
      [9.4, 11.6, "Also count training, idle capacity and the hardware's life."],
      [11.8, 13.6, "Build the smallest system that meets the need."],
    ],
    build(stage) {
      const per = D16.box(stage, {
        x: 120,
        y: Y,
        w: 220,
        h: 120,
        title: "0.5 Wh",
        sub: "per answer",
        tone: "blue",
        fs: 40,
      });
      const times = D4.label(stage, { x: 275, y: Y, text: "times", fs: 30 });
      const uses = D16.box(stage, {
        x: 440,
        y: Y,
        w: 240,
        h: 120,
        title: "2 million",
        sub: "answers a day",
        tone: "orange",
        fs: 40,
      });
      const is = D4.label(stage, { x: 595, y: Y, text: "is", fs: 30 });
      const res = D16.box(stage, {
        x: 770,
        y: Y,
        w: 280,
        h: 120,
        title: "",
        sub: "a day",
        tone: "orange",
        solid: true,
        fs: 40,
      });
      const reb = D4.tag(stage, { x: 600, y: 250, text: "cheaper answers, more use", tone: "red", fs: 30 });
      const also = D4.label(stage, { x: 468, y: 330, text: "also count", fs: 30 });
      const rest = ["training", "idle capacity", "hardware life cycle"].map((title, i) =>
        D16.box(stage, { x: 160 + i * 308, y: 420, w: 284, h: 96, title, tone: "grey", fs: 30 }),
      );
      const small = D4.tag(stage, {
        x: 468,
        y: 560,
        text: "the smallest system that does the job",
        tone: "green",
        solid: true,
        fs: 32,
      });
      return (t) => {
        const eff = t >= 3.4;
        const more = t >= 6.4;
        per.set({
          k: ramp(t, 0.4, 0.8),
          title: eff ? "0.25 Wh" : "0.5 Wh",
          tone: eff ? "green" : "blue",
          s: 1 + 0.1 * flash(t, 3.4, 3.8),
        });
        times.set({ k: ramp(t, 0.7, 1.0) });
        uses.set({ k: ramp(t, 0.9, 1.3), title: more ? "6 million" : "2 million", s: 1 + 0.1 * flash(t, 6.4, 6.8) });
        is.set({ k: ramp(t, 1.2, 1.5) });
        const kwh = more ? R.more : eff ? R.eff : R.base;
        res.set({
          k: ramp(t, 1.4, 1.9),
          title: `${D17.group(kwh)} kWh`,
          tone: more ? "red" : eff ? "green" : "orange",
          s: 1 + 0.1 * (flash(t, 3.5, 3.9) + flash(t, 6.5, 6.9)),
        });
        reb.set({ k: ramp(t, 6.8, 7.2) });
        also.set({ k: ramp(t, 9.4, 9.8) });
        rest.forEach((b, i) => b.set({ k: ramp(t, 9.4 + 0.4 * i, 9.9 + 0.4 * i) }));
        small.set({ k: ramp(t, 11.8, 12.3) });
      };
    },
  });
})();
