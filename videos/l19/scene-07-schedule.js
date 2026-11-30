/* Lecture 19 video, scene 07-schedule: the wall trains from snapshot 0 to 25, 100 and 300 (blending between them) while two
   bars on the right shrink: learning rate (blue, 0.60 -> 0.05) and neighbourhood (orange, 3.5 -> 0.5); a 'paints hung' tile
   counts 0 -> 300. A recipe strip sits at the top right first.
   Story: 0.4 recipe (pick, winner, pull), 3.4 bars and training starts, training runs 3.6-9.6, 9.8 'smooth bands' tag. */
VID.scene({
  kicker: "THE LEARNING LOOP",
  title: ["Big moves first,", "small moves later"],
  dur: 13,
  caps: [
    [0.4, 3.2, "Repeat: pick a paint, find the winner, pull its neighbourhood."],
    [3.4, 6.4, "Early on, big moves: a high learning rate, a wide neighbourhood."],
    [6.6, 9.6, "Both shrink over time, so later paints only polish."],
    [9.8, 12.7, "After 300 paints: smooth bands of colour."],
  ],
  build(stage, V) {
    const { l13: L13, l18: L18, l19: L19, ramp } = V;
    const svg = V.l5.svg(stage, 936, 640);
    const wall = L19.wall(svg, 20, 40, 72);
    const steps = ["pick a paint", "find the winner", "pull its neighbours"].map((s, i) =>
      L13.tag(stage, {
        x: 480,
        y: 30 + i * 64,
        text: `${i + 1}. ${s}`,
        tone: ["blue", "green", "orange"][i],
        solid: true,
      }),
    );
    const BX = 480,
      BW = 430;
    const barBg = [250, 360].map((y) =>
      L18.rect(svg, { x: BX, y: y + 40, w: BW, h: 40, rx: 12, tone: "grey", fill: "dim", sw: 3 }),
    );
    const bars = [250, 360].map((y, i) =>
      L18.rect(svg, { x: BX, y: y + 40, w: BW, h: 40, rx: 12, tone: i ? "orange" : "blue", fill: "c", sw: 3 }),
    );
    const labs = ["learning rate", "neighbourhood"].map((s, i) =>
      L13.label(stage, {
        x: BX,
        y: 250 + 110 * i,
        w: 260,
        text: s,
        tone: i ? "orange" : "blue",
        align: "left",
        bold: true,
      }),
    );
    const vals = [0, 1].map((i) =>
      L13.label(stage, {
        x: BX + 280,
        y: 250 + 110 * i,
        w: 150,
        text: "",
        tone: i ? "orange" : "blue",
        align: "right",
        bold: true,
      }),
    );
    const hung = L18.tile(stage, { x: BX, y: 480, w: 200, h: 130, label: "paints hung", tone: "purple" });
    const smooth = L13.tag(stage, { x: 40, y: 520, text: "smooth bands of colour", tone: "green", solid: true });
    const KEYS = [0, 25, 100, 300];
    return (t) => {
      steps.forEach((s, i) => s.set({ k: ramp(t, 0.4 + 0.8 * i, 0.8 + 0.8 * i) }));
      const f = ramp(t, 3.6, 9.6, V.ease.inOut);
      const s = Math.round(300 * f);
      let j = 0;
      while (j < KEYS.length - 2 && s > KEYS[j + 1]) j++;
      const W = L19.mix(
        L19.WALL.coop[KEYS[j]],
        L19.WALL.coop[KEYS[j + 1]],
        Math.min(1, (s - KEYS[j]) / (KEYS[j + 1] - KEYS[j])),
      );
      wall.set(W, { k: ramp(t, 0.4, 0.9) });
      const q = 1 - s / 300;
      const eta = 0.05 + 0.55 * q,
        rad = 0.5 + 3 * q;
      const kb = ramp(t, 3.4, 3.8);
      bars.forEach((b, i) => {
        b.setAttribute("width", (BW * (i ? rad / 3.5 : eta / 0.6)).toFixed(1));
        L18.op(b, kb);
      });
      barBg.forEach((b) => L18.op(b, kb));
      labs.forEach((l) => l.set({ k: kb }));
      vals[0].set({ k: kb, text: eta.toFixed(2) });
      vals[1].set({ k: kb, text: rad.toFixed(1) });
      hung.set({ k: kb, text: String(s) });
      smooth.set({ k: ramp(t, 9.8, 10.2) });
    };
  },
});
