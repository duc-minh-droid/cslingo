/* Lecture 19 video, scene 03-map: what a SOM is for. Left: a box of scattered tins (coloured dots, 'many numbers each');
   an arrow; right: the trained 6 x 6 wall (coop after 300 paints) where similar colours sit together. Then a country example
   card below: 200+ countries x 39 indicators -> a 2D map, rich to poor (an arrow tag), with clusters.
   Story: 0.4 scatter, 1.6 arrow, 2.0 wall; 3.6 'neighbours stay neighbours' tag; 6.8 country card; 9.8 rich -> poor tag. */
VID.scene({
  kicker: "SELF-ORGANISING MAPS",
  title: ["Many numbers in,", "a small map out"],
  dur: 13,
  caps: [
    [0.4, 3.4, "A self-organising map squashes many numbers onto a small grid."],
    [3.6, 6.6, "Similar items land side by side: neighbours stay neighbours."],
    [6.8, 9.6, "Two hundred countries, 39 numbers each, became one 2D map."],
    [9.8, 12.7, "A rich-to-poor order appeared by itself, with clusters."],
  ],
  build(stage, V) {
    const { l13: L13, l18: L18, l19: L19, ramp } = V;
    const svg = V.l5.svg(stage, 936, 640);
    L18.rect(svg, { x: 20, y: 20, w: 330, h: 330, rx: 20, tone: "blue", fill: "dim", sw: 4 });
    const r = L18.rng(8);
    const dots = Array.from({ length: 24 }, (_, i) => {
      const d = L18.circ(svg, 50 + r() * 270, 50 + r() * 270, 16, "grey");
      d.style.fill = L19.rgb(L19.PAINTS[i % 8][1]);
      return d;
    });
    const arrow = L13.arrow(svg, { tone: "grey", w: 8, head: 24 });
    const wall = L19.wall(svg, 520, 20, 58);
    const many = L13.label(stage, { x: 20, y: 360, w: 330, text: "many numbers each", tone: "blue" });
    const keep = L13.tag(stage, { x: 520, y: 368, text: "neighbours stay neighbours", tone: "green", solid: true });
    const ctry = L18.card(stage, {
      x: 20,
      y: 440,
      w: 520,
      h: 180,
      tone: "blue",
      text: "200+ countries\n39 indicators each\none dot on a 2D map",
    });
    const order = L13.tag(stage, { x: 580, y: 470, text: "rich to poor", tone: "orange", solid: true });
    const clus = L13.tag(stage, { x: 580, y: 550, text: "clusters", tone: "purple", solid: true });
    return (t) => {
      dots.forEach((d, i) =>
        V.place(d, {
          s: ramp(t, 0.4 + 0.04 * i, 0.8 + 0.04 * i, V.ease.back),
          o: ramp(t, 0.4 + 0.04 * i, 0.6 + 0.04 * i),
        }),
      );
      many.set({ k: ramp(t, 1.0, 1.4) });
      arrow.set({ a: [370, 185], b: [500, 185], k: ramp(t, 1.6, 2.1) });
      wall.set(L19.WALL.coop[300], { k: ramp(t, 2.0, 2.6) });
      keep.set({ k: ramp(t, 3.6, 4.0) });
      ctry.set({ k: ramp(t, 6.8, 7.3) });
      order.set({ k: ramp(t, 9.8, 10.2) });
      clus.set({ k: ramp(t, 10.6, 11.0) });
    };
  },
});
