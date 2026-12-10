/* Lecture 17 (ds-17) · scene 5 (COUNT THE WORK): C ≈ 6ND (lesson 17.3, D17.FLOPS).
   Story (local seconds): 0.4 tag '1 multiply-add: 2 FLOPs'; 3.0 / 3.9 / 4.8 three boxes pop: Forward 2ND (blue), Backward
   2ND (purple, weight gradients), Backward 2ND (purple, previous layer); 6.8-7.8 they slide down and shrink into one orange
   box 'C ≈ 6ND'; 9.0 / 9.6 tags 'N: 70 billion parameters' and 'D: 1.4 trillion tokens', 10.4 the green result
   '5.88 × 10²³ FLOPs'; 12.2 the grey tag 'at 1 EFLOP/s: about 6.8 days'. */
(function () {
  const V = window.VID;
  const D4 = V.d4;
  const D16 = V.d16;
  const D17 = V.d17;
  const { ramp, lerp, ease: E } = V;
  const F = D17.FLOPS;
  D17.same("scene 5 numbers", [F.cText, F.days], ["5.88 × 10²³", 6.8]);

  V.scene({
    kicker: "COUNT THE WORK",
    title: ["Training work:", "C is about 6ND"],
    dur: 15,
    caps: [
      [0.4, 2.8, "Count the work: one multiply-add is two FLOPs."],
      [3.0, 6.6, "Forward 2ND, then two backward passes of 2ND each."],
      [6.8, 8.8, "Together, the training work C is about 6ND."],
      [9.0, 12.0, `70 billion parameters, 1.4 trillion tokens: ${F.cText} FLOPs.`],
      [12.2, 14.6, `At a sustained 1 EFLOP per second, about ${F.days} days.`],
    ],
    build(stage) {
      const fl = D4.tag(stage, { x: 468, y: 40, text: "1 multiply-add: 2 FLOPs", tone: "grey", fs: 32 });
      const passes = [
        ["Forward: 2ND", "layer output", "blue"],
        ["Backward: 2ND", "weight gradients", "purple"],
        ["Backward: 2ND", "previous layer", "purple"],
      ].map(([title, sub, tone], i) =>
        D16.box(stage, { x: 160 + i * 308, y: 170, w: 290, h: 140, title, sub, tone, fs: 32 }),
      );
      const total = D16.box(stage, {
        x: 468,
        y: 300,
        w: 400,
        h: 100,
        title: "C ≈ 6ND",
        tone: "orange",
        solid: true,
        fs: 44,
      });
      const nTag = D4.tag(stage, { x: 250, y: 410, text: "N: 70 billion parameters", tone: "purple", fs: 30 });
      const dTag = D4.tag(stage, { x: 700, y: 410, text: "D: 1.4 trillion tokens", tone: "blue", fs: 30 });
      const res = D4.tag(stage, { x: 468, y: 496, text: `${F.cText} FLOPs`, tone: "green", solid: true, fs: 40 });
      const time = D4.tag(stage, { x: 468, y: 584, text: `at 1 EFLOP/s: about ${F.days} days`, tone: "grey", fs: 30 });
      return (t) => {
        fl.set({ k: ramp(t, 0.4, 0.8) });
        const m = ramp(t, 6.8, 7.8, E.inOut);
        passes.forEach((b, i) => {
          const dx = 468 - (160 + i * 308);
          b.set({
            k: ramp(t, 3.0 + 0.9 * i, 3.5 + 0.9 * i),
            x: dx * m,
            y: 130 * m,
            s: lerp(1, 0.6, m),
            o: 1 - ramp(m, 0.6, 1),
          });
        });
        total.set({ k: ramp(t, 7.4, 7.9) });
        nTag.set({ k: ramp(t, 9.0, 9.4) });
        dTag.set({ k: ramp(t, 9.6, 10.0) });
        res.set({ k: ramp(t, 10.4, 10.9) });
        time.set({ k: ramp(t, 12.2, 12.6) });
      };
    },
  });
})();
