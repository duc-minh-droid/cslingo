/* Lecture 17 (ds-17) · scene 6 (BETTER DATA, RIGHT SIZE): curating training data, and model size (lesson 17.4).
   Left: a pile of 12 example chips in two rows, 4 of them red (repeats and errors). Right: three model boxes, Small, Medium
   and Large, growing in size.
   Story (local seconds): 0.4-1.6 the chips pop in; 1.8 orange tag 'permission?' over the pile; 3.6-4.6 the red chips shrink
   away, 4.8 the rest turn green, tag 'curated: smaller, better'; 7.0 / 7.5 / 8.0 the model boxes pop in; 10.0 Large turns
   red with the tag 'too costly for the task', Small gets a green ring. */
(function () {
  const V = window.VID;
  const D4 = V.d4;
  const D16 = V.d16;
  const { ramp, ease: E } = V;
  const seq = D4.seq;
  const BAD = [1, 4, 8, 11];

  V.scene({
    kicker: "BETTER DATA, RIGHT SIZE",
    title: ["Clean data,", "a model that fits"],
    dur: 13,
    caps: [
      [0.4, 3.4, "More data means storage, cleaning and permission checks."],
      [3.6, 6.8, "Curation drops repeats and errors: better can beat bigger."],
      [7.0, 9.8, "Bigger models need more memory and computation."],
      [10.0, 12.6, "Too costly or slow for the task? Then it is the wrong choice."],
    ],
    build(stage) {
      const rows = [0, 1].map((r) =>
        D4.chips(stage, { x: 24, y: 200 + r * 90, n: 6, w: 60, h: 66, gap: 10, fs: 0, radius: 14, lip: 5 }),
      );
      const chip = (i) => [rows[Math.floor(i / 6)], i % 6];
      const perm = D4.tag(stage, { x: 232, y: 140, text: "permission?", tone: "orange", fs: 30 });
      const clean = D4.tag(stage, {
        x: 232,
        y: 440,
        text: "curated: smaller, better",
        tone: "green",
        solid: true,
        fs: 30,
      });
      const models = [
        [100, 220, 96, "Small", "less memory"],
        [290, 260, 110, "Medium", ""],
        [500, 340, 150, "Large", "more memory, slower"],
      ];
      let top = 20;
      const boxes = models.map(([, w, h, title, sub]) => {
        const b = D16.box(stage, { x: 690, y: top + h / 2, w, h, title, sub, tone: "purple", fs: 32 });
        top += h + 30;
        return b;
      });
      const tooBig = D4.tag(stage, {
        x: 690,
        y: 480,
        text: "too costly for the task",
        tone: "red",
        solid: true,
        fs: 30,
      });
      return (t) => {
        const drop = ramp(t, 3.6, 4.6, E.inOut);
        for (let i = 0; i < 12; i++) {
          const [row, j] = chip(i);
          const k = seq(t, 0.4, 0.1, 0.3, i);
          const bad = BAD.includes(i);
          row.set(j, {
            tone: bad ? "red" : t >= 4.8 ? "green" : "grey",
            solid: true,
            s: (0.6 + 0.4 * E.pop(k)) * (bad ? 1 - drop : 1),
            o: Math.min(1, k * 3) * (bad ? 1 - drop : 1),
          });
        }
        perm.set({ k: ramp(t, 1.8, 2.2) });
        clean.set({ k: ramp(t, 4.8, 5.2) });
        const flag = ramp(t, 10.0, 10.4);
        boxes.forEach((b, i) =>
          b.set({
            k: ramp(t, 7.0 + 0.5 * i, 7.5 + 0.5 * i),
            tone: i === 2 && flag > 0 ? "red" : i === 0 && flag > 0 ? "green" : "purple",
            ring: i === 0 ? flag : 0,
          }),
        );
        tooBig.set({ k: flag });
      };
    },
  });
})();
