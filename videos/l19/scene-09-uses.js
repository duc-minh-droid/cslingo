/* Lecture 19 video, scene 09-uses: a 'better starts' card (four lines) on the left; four use tags on the right; then a
   many-objective strip: five objective chips (O1..O5, five tones) above a 5 x 5 map whose nodes take the tone of the objective
   their solutions do best (a fixed, illustrative pattern of clusters).
   Story: 0.4 better starts card, 3.6 use tags, 6.8 objectives + plain map, 10.0 the map colours in. */
VID.scene({
  kicker: "STARTS AND USES",
  title: ["Start well,", "then put it to work"],
  dur: 13,
  caps: [
    [0.4, 3.4, "Better starts: data-range random, principal components, real samples, k-means."],
    [3.6, 6.6, "SOMs help with visualisation, speech, diagnostics and data mining."],
    [6.8, 9.8, "Five objectives can't be plotted, so a SOM clusters the solutions..."],
    [10.0, 12.7, "...and each node is coloured by the objective it does best."],
  ],
  build(stage, V) {
    const { l13: L13, l18: L18, ramp } = V;
    const svg = V.l5.svg(stage, 936, 640);
    const starts = L18.card(stage, {
      x: 20,
      y: 20,
      w: 440,
      h: 250,
      tone: "green",
      text: "better starts\ndata-range random\nprincipal components\nreal samples · k-means",
    });
    const uses = ["visualisation", "speech analysis", "diagnostics", "data mining"].map((s, i) =>
      L13.tag(stage, { x: 500, y: 30 + i * 62, text: s, tone: "blue", solid: true }),
    );
    const TONES = ["red", "blue", "green", "orange", "purple"];
    const objs = TONES.map((tn, i) =>
      L13.chip(stage, { x: 30 + i * 90, y: 320, w: 76, h: 60, text: `O${i + 1}`, tone: tn, fs: 30 }),
    );
    const PAT = ["00111", "00112", "44122", "44332", "44333"].map((r) => r.split("").map(Number));
    const nodes = [];
    for (let y = 0; y < 5; y++)
      for (let x = 0; x < 5; x++)
        nodes.push([
          PAT[y][x],
          L18.rect(svg, { x: 520 + x * 62, y: 300 + y * 62, w: 54, h: 54, rx: 10, tone: "grey", fill: "dim", sw: 3 }),
        ]);
    const lab = L13.label(stage, { x: 20, y: 420, w: 460, text: "five objectives per solution", tone: "grey" });
    const som = L13.tag(stage, { x: 60, y: 500, text: "SOM: cluster, then colour", tone: "purple", solid: true });
    return (t) => {
      starts.set({ k: ramp(t, 0.4, 0.9) });
      uses.forEach((u, i) => u.set({ k: ramp(t, 3.6 + 0.4 * i, 4.0 + 0.4 * i) }));
      objs.forEach((o, i) => o.set({ k: ramp(t, 6.8 + 0.15 * i, 7.2 + 0.15 * i), solid: true }));
      lab.set({ k: ramp(t, 7.2, 7.6) });
      som.set({ k: ramp(t, 8.6, 9.0) });
      nodes.forEach(([o, r], i) => {
        const c = t >= 10.0 + 0.05 * i;
        L18.paint(r, c ? TONES[o] : "grey", c ? "c" : "dim");
        L18.op(r, ramp(t, 7.6, 8.2));
      });
    };
  },
});
