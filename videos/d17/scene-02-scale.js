/* Lecture 17 (ds-17) · scene 2 (WHAT SCALE MEANS): Parrot, a crowd that grows, and the three kinds of scale (lesson 17.1).
   Story (local seconds): 0.4 the Parrot box pops in; 1.0 three students; 3.0-4.6 the crowd fills to 30 and the orange tag
   '1 million students' pops; 5.6 / 6.4 / 7.2 the three kinds of scale pop in a row; 9.8-13.6 each gets a ring in turn
   while the tag 'what limits us next?' shows. */
(function () {
  const V = window.VID;
  const D4 = V.d4;
  const D16 = V.d16;
  const { ramp, ease: E } = V;
  const seq = D4.seq;

  V.scene({
    kicker: "WHAT SCALE MEANS",
    title: ["More users, harder tasks,", "finite computers"],
    dur: 14,
    caps: [
      [0.4, 2.8, "Parrot answers students' questions."],
      [3.0, 5.4, "Now a million students want it, all at once."],
      [5.6, 9.6, "Scale means three things: capability, training and serving."],
      [9.8, 13.6, "Speed up one part, then ask what limits you next."],
    ],
    build(stage) {
      const svg = D4.svg(stage);
      const parrot = D16.box(stage, {
        x: 200,
        y: 90,
        w: 340,
        h: 120,
        title: "Parrot",
        sub: "a chat assistant",
        tone: "blue",
      });
      const people = [];
      for (let i = 0; i < 30; i++) {
        const g = D4.person(520 + (i % 10) * 40, 40 + Math.floor(i / 10) * 52, 40, i < 3 ? "blue" : "orange");
        svg.append(g);
        people.push(g);
      }
      const crowd = D4.tag(stage, { x: 700, y: 200, text: "1 million students", tone: "orange", solid: true, fs: 30 });
      const kinds = [
        ["Capability", "more tasks, reliably", "green"],
        ["Training", "data and computation", "purple"],
        ["Serving", "requests: fast, cheap", "blue"],
      ].map(([title, sub, tone], i) =>
        D16.box(stage, { x: 160 + i * 308, y: 380, w: 284, h: 150, title, sub, tone, fs: 34 }),
      );
      const next = D4.tag(stage, { x: 468, y: 540, text: "what limits us next?", tone: "red", fs: 30 });
      return (t) => {
        parrot.set({ k: ramp(t, 0.4, 0.9) });
        people.forEach((g, i) => {
          const k = i < 3 ? ramp(t, 1.0 + 0.2 * i, 1.4 + 0.2 * i, E.pop) : seq(t, 3.0, 0.05, 0.3, i - 3);
          V.place(g, { s: 0.5 + 0.5 * E.pop(k), o: Math.min(1, k * 3) });
        });
        crowd.set({ k: ramp(t, 4.4, 4.8) });
        kinds.forEach((b, i) => {
          const ring = ramp(t, 9.8 + i * 1.1, 10.2 + i * 1.1) * (1 - ramp(t, 10.6 + i * 1.1, 11.0 + i * 1.1));
          b.set({ k: ramp(t, 5.6 + 0.8 * i, 6.1 + 0.8 * i), ring });
        });
        next.set({ k: ramp(t, 9.8, 10.2) });
      };
    },
  });
})();
