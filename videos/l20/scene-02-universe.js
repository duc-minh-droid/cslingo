/* Lecture 20 video, scene 02-universe: Juniper's game 'Moss Caves' tag; a grey card 'late 1940s: Stan Ulam and John von
   Neumann'; then on the right a rule 90 automaton (L20.ECA[90]) draws row by row: blue 'local rules' tag, then a green
   'global pattern' tag, and three field tags (chemistry, physics, biology).
   Story: 0.4 Moss Caves, 3.4 the 1940s card, 6.4 rows build to 9.2, 9.4 global pattern, 10.4 fields. */
VID.scene({
  kicker: "A WORLD MADE OF SQUARES",
  title: ["A toy universe", "that builds itself"],
  dur: 13,
  caps: [
    [0.4, 3.2, "Juniper wants a game world that builds itself: Moss Caves."],
    [3.4, 6.2, "In the late 1940s, Ulam and von Neumann imagined a toy universe of cells."],
    [6.4, 9.2, "Each cell follows simple local rules..."],
    [9.4, 12.7, "...and complex global patterns emerge."],
  ],
  build(stage, V) {
    const { l13: L13, l18: L18, l20: L20, ramp } = V;
    const svg = V.l5.svg(stage, 936, 640);
    const g = L20.grid(svg, 430, 40, 31, 16, 16);
    const moss = L13.tag(stage, { x: 20, y: 30, text: "Juniper's game: Moss Caves", tone: "green", solid: true });
    const card = L18.card(stage, {
      x: 20,
      y: 120,
      w: 380,
      h: 200,
      tone: "grey",
      text: "late 1940s\nStan Ulam and\nJohn von Neumann",
    });
    const toy = L13.tag(stage, { x: 20, y: 340, text: "a toy universe", tone: "orange", solid: true });
    const loc = L13.tag(stage, { x: 440, y: 320, text: "local rules", tone: "blue", solid: true });
    const glob = L13.tag(stage, { x: 640, y: 320, text: "global pattern", tone: "green", solid: true });
    const fields = ["chemistry", "physics", "biology"].map((s, i) =>
      L13.tag(stage, { x: 20 + i * 230, y: 520, text: s, tone: "purple" }),
    );
    return (t) => {
      moss.set({ k: ramp(t, 0.4, 0.8) });
      card.set({ k: ramp(t, 3.4, 3.9) });
      toy.set({ k: ramp(t, 4.4, 4.8) });
      const shown = Math.floor(16 * ramp(t, 6.4, 9.2, (x) => x));
      g.set(
        L20.ECA[90].map((r, j) => (j < shown ? r : r.map(() => 0))),
        { k: ramp(t, 6.2, 6.6) },
      );
      loc.set({ k: ramp(t, 6.6, 7.0) });
      glob.set({ k: ramp(t, 9.4, 9.8) });
      fields.forEach((f, i) => f.set({ k: ramp(t, 10.4 + 0.3 * i, 10.8 + 0.3 * i) }));
    };
  },
});
