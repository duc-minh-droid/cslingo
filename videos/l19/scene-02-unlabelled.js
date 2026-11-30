/* Lecture 19 video, scene 02-unlabelled: Wren's tins carry only three numbers (red, green, blue). Four tins pop in a row
   (y 30..230) with their numbers; a red 'no names, no groups' tag; then two cards: Supervised (blue, inputs + targets) and
   Unsupervised (green, inputs only), the green one gets a 'Wren's job' tag.
   Story: 0.4 tins, 3.2 red tag, 5.8 cards, 8.4 Wren's job; hold to 12. */
VID.scene({
  kicker: "LEARNING WITH NO ANSWER KEY",
  title: ["Paint tins", "with no names"],
  dur: 12,
  caps: [
    [0.4, 3.0, "Wren's paint tins carry only three numbers: red, green, blue."],
    [3.2, 5.6, "No names, no groups: nobody gives the answers."],
    [5.8, 8.2, "Supervised learning has targets. Unsupervised has inputs only."],
    [8.4, 11.7, "Wren's job is unsupervised: find the order in the data."],
  ],
  build(stage, V) {
    const { l13: L13, l18: L18, l19: L19, ramp } = V;
    const svg = V.l5.svg(stage, 936, 640);
    const TINS = [0, 5, 2, 3].map((i) => L19.PAINTS[i][1]);
    const tins = TINS.map((c, i) => {
      const r = L18.rect(svg, { x: 40 + i * 225, y: 30, w: 150, h: 130, rx: 20, tone: "grey", fill: "dim", sw: 5 });
      r.style.fill = L19.rgb(c);
      return r;
    });
    const nums = TINS.map((c, i) =>
      L13.label(stage, {
        x: 25 + i * 225,
        y: 176,
        w: 180,
        text: c.map((v) => v.toFixed(2).slice(1)).join(" "),
        tone: "blue",
      }),
    );
    const none = L13.tag(stage, { x: 300, y: 236, text: "no names, no groups", tone: "red", solid: true });
    const sup = L18.card(stage, {
      x: 24,
      y: 320,
      w: 430,
      h: 220,
      tone: "blue",
      text: "Supervised\ninputs + targets\n'this one is Poppy'",
    });
    const uns = L18.card(stage, {
      x: 482,
      y: 320,
      w: 430,
      h: 220,
      tone: "green",
      text: "Unsupervised\ninputs only\nfind the groups",
    });
    const job = L13.tag(stage, { x: 600, y: 560, text: "Wren's job", tone: "green", solid: true });
    return (t) => {
      tins.forEach((r, i) =>
        V.place(r, {
          s: 0.6 + 0.4 * ramp(t, 0.4 + 0.3 * i, 0.8 + 0.3 * i, V.ease.back),
          o: ramp(t, 0.4 + 0.3 * i, 0.6 + 0.3 * i),
        }),
      );
      nums.forEach((l, i) => l.set({ k: ramp(t, 0.7 + 0.3 * i, 1.1 + 0.3 * i) }));
      none.set({ k: ramp(t, 3.2, 3.6) });
      sup.set({ k: ramp(t, 5.8, 6.3), o: 1 - 0.5 * ramp(t, 8.4, 8.8) });
      uns.set({ k: ramp(t, 6.3, 6.8) });
      job.set({ k: ramp(t, 8.4, 8.8) });
    };
  },
});
