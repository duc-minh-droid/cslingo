/* Lecture 20 video, scene 07-classes: three property chips (localism, parallelism, homogeneity), a red 'can't predict it from
   the rules' tag, then Wolfram's four classes as four small pictures: class 1 rule 0 (all off), class 2 a blinker
   (L20.BLINK, flipping), class 3 rule 30, class 4 rule 110 (from L20.ECA, 31 x 16 at 8 px).
   Story: 0.4 properties, 3.6 can't predict, 6.8 classes 1 and 2, 10.2 classes 3 and 4. */
VID.scene({
  kicker: "WHAT EVERY CA SHARES",
  title: ["Local, parallel,", "the same everywhere"],
  dur: 13,
  caps: [
    [0.4, 3.4, "Every CA is local, parallel and the same everywhere."],
    [3.6, 6.6, "But you can't predict what a CA will do just from its rules."],
    [6.8, 10.0, "Wolfram's classes: it settles flat, or into simple repeating shapes..."],
    [10.2, 12.7, "...or chaos, or complex structures that last."],
  ],
  build(stage, V) {
    const { l13: L13, l20: L20, ramp } = V;
    const svg = V.l5.svg(stage, 936, 640);
    const props = ["localism", "parallelism", "homogeneity"].map((s, i) =>
      L13.tag(stage, { x: [20, 220, 450][i], y: 20, text: s, tone: ["blue", "orange", "green"][i], solid: true }),
    );
    const pred = L13.tag(stage, { x: 20, y: 100, text: "can't predict it from the rules", tone: "red", solid: true });
    const X = [20, 250, 480, 710];
    const pics = [
      L20.grid(svg, X[0], 230, 31, 16, 7),
      L20.grid(svg, X[1] + 20, 230, 14, 12, 14),
      L20.grid(svg, X[2], 230, 31, 16, 7),
      L20.grid(svg, X[3], 230, 31, 16, 7),
    ];
    const names = ["1: flat", "2: repeats", "3: chaos", "4: complex"].map((s, i) =>
      L13.label(stage, { x: X[i], y: 420, w: 220, text: s, tone: "purple", bold: true }),
    );
    return (t) => {
      props.forEach((p, i) => p.set({ k: ramp(t, 0.4 + 0.5 * i, 0.8 + 0.5 * i) }));
      pred.set({ k: ramp(t, 3.6, 4.0) });
      const ks = [6.8, 7.8, 10.2, 11.0].map((a) => ramp(t, a, a + 0.5));
      pics[0].set(L20.ECA[0], { k: ks[0] });
      pics[1].set(L20.BLINK[Math.floor(Math.max(0, t - 7.8) / 0.6) % 2], { k: ks[1] });
      pics[2].set(L20.ECA[30], { k: ks[2] });
      pics[3].set(L20.ECA[110], { k: ks[3] });
      names.forEach((n, i) => n.set({ k: ks[i] }));
    };
  },
});
