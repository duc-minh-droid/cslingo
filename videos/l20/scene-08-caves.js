/* Lecture 20 video, scene 08-caves: the cave map (L20.CAVE, 30 x 18 at 22 px) starts as random rock (orange, 45%); the rule
   card 'rock if T is at least 5 / T: rock in the 3 by 3 block / otherwise floor'; four passes at 7.4, 8.1, 8.8, 9.5 with a
   pass tile; then two tags: forest fires (red) and epidemics (blue).
   Story: 0.4 noise, 3.6 rule card, 7.2-10.2 passes, 10.4 the other uses. */
VID.scene({
  kicker: "CA IN THE WILD",
  title: ["Carve a cave", "with one rule"],
  dur: 14,
  caps: [
    [0.4, 3.4, "Juniper's caves start as random rock."],
    [3.6, 7.0, "The rule: rock if T is at least 5 in the 3 by 3 block, otherwise floor."],
    [7.2, 10.2, "A few passes, and specks vanish while caves open up."],
    [10.4, 13.7, "The same idea models forest fires and epidemics like Covid-19."],
  ],
  build(stage, V) {
    const { l13: L13, l18: L18, l20: L20, ramp } = V;
    const svg = V.l5.svg(stage, 936, 640);
    const g = L20.grid(svg, 20, 20, 30, 18, 22);
    const rule = L18.card(stage, {
      x: 20,
      y: 430,
      w: 470,
      h: 190,
      tone: "orange",
      text: "rock if T is at least 5\nT: rock in the 3 by 3 block\notherwise floor",
    });
    const pass = L18.tile(stage, { x: 520, y: 430, w: 170, h: 120, label: "passes", tone: "purple", fs: 44 });
    const fire = L13.tag(stage, { x: 720, y: 440, text: "forest fires", tone: "red", solid: true });
    const epi = L13.tag(stage, { x: 720, y: 520, text: "epidemics", tone: "blue", solid: true });
    return (t) => {
      const s = [7.4, 8.1, 8.8, 9.5].filter((a) => t >= a).length;
      g.set(L20.CAVE[s], { on: "orange", k: ramp(t, 0.4, 0.9) });
      rule.set({ k: ramp(t, 3.6, 4.1) });
      pass.set({ k: ramp(t, 7.2, 7.6), text: String(s) });
      fire.set({ k: ramp(t, 10.4, 10.8) });
      epi.set({ k: ramp(t, 11.0, 11.4) });
    };
  },
});
