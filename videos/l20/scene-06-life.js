/* Lecture 20 video, scene 06-life: Conway's Game of Life. Two rule cards (blue 'off cell: exactly 3 on neighbours, turns on',
   purple 'on cell: 2 or 3 on neighbours, stays on'), then a 14 x 12 torus (L20.GLIDER) stepping one generation every 0.4 s
   from 6.8 to 10.0 (generations 0..8), with a generation tile; 'emerges' tag at 10.4.
   Story: 0.4 title tag, 3.6 the two rule cards, 6.8 the glider walks, 10.4 emergent tag. */
VID.scene({
  kicker: "THE GAME OF LIFE",
  title: ["Two rules,", "endless surprises"],
  dur: 14,
  caps: [
    [0.4, 3.4, "Conway's Game of Life uses just two rules."],
    [3.6, 6.6, "Off with exactly 3 on neighbours: on. On with 2 or 3: stays on."],
    [6.8, 10.2, "A glider rebuilds itself every 4 generations, one square along."],
    [10.4, 13.7, "Nobody wrote walk into the rules: it emerges."],
  ],
  build(stage, V) {
    const { l13: L13, l18: L18, l20: L20, ramp } = V;
    const svg = V.l5.svg(stage, 936, 640);
    const g = L20.grid(svg, 440, 30, 14, 12, 34);
    const born = L18.card(stage, {
      x: 20,
      y: 30,
      w: 390,
      h: 150,
      tone: "blue",
      text: "off cell\nexactly 3 on neighbours:\nturns on",
    });
    const stay = L18.card(stage, {
      x: 20,
      y: 200,
      w: 390,
      h: 150,
      tone: "purple",
      text: "on cell\n2 or 3 on neighbours:\nstays on",
    });
    const gen = L18.tile(stage, { x: 20, y: 380, w: 200, h: 120, label: "generation", tone: "green", fs: 44 });
    const emer = L13.tag(stage, { x: 20, y: 540, text: "walking emerges", tone: "green", solid: true });
    return (t) => {
      born.set({ k: ramp(t, 3.6, 4.1) });
      stay.set({ k: ramp(t, 5.0, 5.5) });
      const n = Math.max(0, Math.min(8, Math.floor((t - 6.8) / 0.4) + 1));
      g.set(L20.GLIDER[t < 6.8 ? 0 : n], { k: ramp(t, 0.4, 0.9) });
      gen.set({ k: ramp(t, 6.8, 7.2), text: String(t < 6.8 ? 0 : n) });
      emer.set({ k: ramp(t, 10.4, 10.8) });
    };
  },
});
