/* Lecture 17 (ds-17) · scene 4 (TRAIN ONCE, ANSWER OFTEN): training versus inference (lesson 17.2).
   Top row (purple): Examples -> Training (adjust weights) -> Saved model (orange). Bottom row (blue): New prompt ->
   Inference (uses the saved model) -> Answer (green); a dashed orange arrow takes the saved model down to Inference.
   Story (local seconds): 0.4-2.4 the top row builds, tag 'once, for days'; 3.8-6.0 the bottom row builds and the saved
   model's arrow draws down; 7.2-11.6 the counter under Inference runs from 1 to 1,000,000 answers while the training tag
   stays at 'once'. */
(function () {
  const V = window.VID;
  const D4 = V.d4;
  const D16 = V.d16;
  const D17 = V.d17;
  const { ramp, ease: E } = V;
  const TOP = 110;
  const BOT = 380;

  V.scene({
    kicker: "TRAIN ONCE, ANSWER OFTEN",
    title: ["Training and", "inference"],
    dur: 12,
    caps: [
      [0.4, 3.6, "Training adjusts the weights on many examples."],
      [3.8, 7.0, "Inference uses the saved model to answer each new prompt."],
      [7.2, 11.6, "Training is rare and huge; inference repeats on every use."],
    ],
    build(stage) {
      const svg = D4.svg(stage);
      const ar = (a, b, o) => D16.arrow(svg, a, b, { w: 6, head: 18, ...o });
      const arrows = [
        ar([254, TOP], [306, TOP], { tone: "purple" }),
        ar([566, TOP], [618, TOP], { tone: "purple" }),
        ar([254, BOT], [306, BOT], { tone: "blue" }),
        ar([566, BOT], [618, BOT], { tone: "blue" }),
        ar([780, TOP + 80], [470, BOT - 82], { tone: "orange" }),
      ];
      const boxes = [
        [140, TOP, "Examples", "many of them", "grey"],
        [436, TOP, "Training", "adjust weights", "purple"],
        [776, TOP, "Saved model", "", "orange"],
        [140, BOT, "New prompt", "from a student", "grey"],
        [436, BOT, "Inference", "use the model", "blue"],
        [776, BOT, "Answer", "", "green"],
      ].map(([x, y, title, sub, tone]) => D16.box(stage, { x, y, w: 228, h: 140, title, sub, tone }));
      const once = D4.tag(stage, { x: 436, y: TOP + 110, text: "once, for days", tone: "purple", fs: 30 });
      const count = D4.tag(stage, { x: 436, y: BOT + 116, text: "", tone: "blue", solid: true, fs: 30 });
      return (t) => {
        [0, 1, 2].forEach((i) => boxes[i].set({ k: ramp(t, 0.4 + 0.5 * i, 0.9 + 0.5 * i) }));
        [3, 4, 5].forEach((i) => boxes[i].set({ k: ramp(t, 3.8 + 0.5 * (i - 3), 4.3 + 0.5 * (i - 3)) }));
        arrows[0].set({ k: ramp(t, 0.7, 1.1, E.inOut) });
        arrows[1].set({ k: ramp(t, 1.2, 1.6, E.inOut) });
        arrows[2].set({ k: ramp(t, 4.1, 4.5, E.inOut) });
        arrows[3].set({ k: ramp(t, 4.6, 5.0, E.inOut) });
        arrows[4].set({ k: ramp(t, 5.2, 6.0, E.inOut) });
        once.set({ k: ramp(t, 2.0, 2.4) });
        const n = Math.round(10 ** (6 * ramp(t, 7.2, 11.0, E.inOut)));
        count.set({ k: ramp(t, 7.0, 7.4), text: `${D17.group(n)} answer${n === 1 ? "" : "s"}` });
      };
    },
  });
})();
