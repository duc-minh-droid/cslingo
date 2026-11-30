/* Lecture 19 video, scene 06-neighbours: the 6 x 6 wall (L19.WALL) starts grey (snapshot 0). The first paint (L19.WALL.first,
   Cornflower) appears on the right; its BMU rings green, its neighbours orange, and the colours blend from snapshot 0 to snapshot 1.
   At 8.8 the big wall fades and two small finished walls appear: 'neighbours move too' (coop 300) and 'winner only' (solo 300).
   Story: 0.4 grey wall, 3.4 Poppy + BMU + neighbours, 4.2-5.6 blend, 6.4 co-operation tag, 8.8 the comparison. */
VID.scene({
  kicker: "CO-OPERATION",
  title: ["Pull the neighbours", "along too"],
  dur: 13,
  caps: [
    [0.4, 3.2, "Wren's wall: 36 hooks, all a dull grey at first."],
    [3.4, 6.2, "Cornflower wins a hook, and its neighbours move towards it too."],
    [6.4, 8.6, "That is co-operation: neighbours learn similar colours."],
    [8.8, 12.7, "Winner only? A few bright hooks, and no order at all."],
  ],
  build(stage, V) {
    const { l13: L13, l18: L18, l19: L19, ramp } = V;
    const svg = V.l5.svg(stage, 936, 640);
    const big = svg.appendChild(V.s("g", {}));
    const wall = L19.wall(big, 30, 30, 70);
    const sw = L18.rect(big, { x: 560, y: 60, w: 130, h: 130, rx: 22, tone: "grey", fill: "dim", sw: 5 });
    const F = L19.WALL.first;
    sw.style.fill = L19.rgb(F.p);
    const name = L13.label(stage, { x: 530, y: 200, w: 190, text: F.name, tone: "blue", bold: true });
    const win = L13.tag(stage, { x: 540, y: 270, text: "winner", tone: "green", solid: true });
    const nb = L13.tag(stage, { x: 540, y: 340, text: "neighbours", tone: "orange", solid: true });
    const coop = L13.tag(stage, { x: 540, y: 440, text: "co-operation", tone: "orange" });
    const small = svg.appendChild(V.s("g", {}));
    const wa = L19.wall(small, 40, 60, 62);
    const wb = L19.wall(small, 520, 60, 62);
    const la = L13.label(stage, { x: 20, y: 470, w: 400, text: "neighbours move too", tone: "green", bold: true });
    const lb = L13.label(stage, { x: 500, y: 470, w: 400, text: "winner only", tone: "red", bold: true });
    return (t) => {
      const out = ramp(t, 8.8, 9.2);
      L18.op(big, 1 - out);
      const on = t >= 3.4;
      wall.set(L19.mix(L19.WALL.coop[0], L19.WALL.coop[1], ramp(t, 4.2, 5.6)), {
        bmu: on ? F.b : -1,
        near: on ? F.near.filter((i) => i !== F.b) : [],
        k: ramp(t, 0.4, 0.9),
      });
      V.place(sw, { s: 0.6 + 0.4 * ramp(t, 3.4, 3.8, V.ease.back), o: ramp(t, 3.4, 3.6) });
      name.set({ k: ramp(t, 3.5, 3.9) * (1 - out) });
      win.set({ k: ramp(t, 3.8, 4.2) * (1 - out) });
      nb.set({ k: ramp(t, 4.2, 4.6) * (1 - out) });
      coop.set({ k: ramp(t, 6.4, 6.8) * (1 - out), solid: true });
      wa.set(L19.WALL.coop[300], { k: ramp(t, 9.0, 9.5) });
      wb.set(L19.WALL.solo[300], { k: ramp(t, 9.4, 9.9) });
      la.set({ k: ramp(t, 9.3, 9.7) });
      lb.set({ k: ramp(t, 9.7, 10.1) });
    };
  },
});
