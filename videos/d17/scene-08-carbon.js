/* Lecture 17 (ds-17) · scene 8 (ENERGY IS NOT CARBON): the same 1,000 kWh a day on three grids (lesson 17.6, D17.GRID).
   Top: a grey box '2 million answers' and an orange box '1,000 kWh a day'. Below: three grid columns (Windy night green,
   Average day grey, Coal-heavy evening red), each with its g per kWh and a CO₂ bar growing up from a base line, 0.28 px per
   kg, and its kg tag.
   Story (local seconds): 0.4 / 1.4 the two top boxes; 3.6-4.6 the columns pop; 5.0-6.8 three orange packets drop from the
   kWh box into the columns (the same electricity); 7.2-8.6 the bars grow, the kg tags pop; 10.2 / 10.6 / 11.0 three tags
   'boundary', 'grid', 'time period' along the bottom. */
(function () {
  const V = window.VID;
  const D4 = V.d4;
  const D16 = V.d16;
  const D17 = V.d17;
  const { ramp, lerp, ease: E } = V;
  const G = D17.GRID;
  D17.same(
    "scene 8 kg",
    G.grids.map((g) => g.kg),
    [50, 250, 700],
  );
  const XS = [160, 468, 776];
  const TONES = ["green", "grey", "red"];
  const BASE = 520;
  const PX = 0.28;

  V.scene({
    kicker: "ENERGY IS NOT CARBON",
    title: ["Same electricity,", "different emissions"],
    dur: 13,
    caps: [
      [0.4, 3.4, `${D17.group(G.uses)} answers at ${G.wh} Wh each: ${D17.group(G.kwh)} kWh a day.`],
      [3.6, 7.0, "The same electricity, from three different grids."],
      [
        7.2,
        10.0,
        `${G.grids
          .map((g) => g.kg)
          .join(", ")
          .replace(/, (\d+)$/, " or $1")} kg of CO₂: energy is not carbon.`,
      ],
      [10.2, 12.6, "A fair comparison states its boundary, grid and time period."],
    ],
    build(stage) {
      const svg = D4.svg(stage);
      const uses = D16.box(stage, { x: 250, y: 60, w: 340, h: 96, title: "2 million answers", tone: "grey", fs: 32 });
      const kwh = D16.box(stage, {
        x: 680,
        y: 60,
        w: 340,
        h: 96,
        title: `${D17.group(G.kwh)} kWh a day`,
        tone: "orange",
        solid: true,
        fs: 32,
      });
      const cols = G.grids.map((g, i) =>
        D16.box(stage, {
          x: XS[i],
          y: 190,
          w: 280,
          h: 96,
          title: g.name,
          sub: `${g.g} g per kWh`,
          tone: TONES[i],
          fs: 28,
        }),
      );
      const base = V.s("line", { x1: 20, x2: 916, y1: BASE, y2: BASE, stroke: D4.tone("grey").c, "stroke-width": 4 });
      svg.append(base);
      const bars = G.grids.map((g, i) => {
        const r = V.s("rect", {
          x: XS[i] - 50,
          width: 100,
          rx: 10,
          fill: D4.tone(TONES[i]).c,
          stroke: D4.tone(TONES[i]).lip,
          "stroke-width": 4,
        });
        svg.append(r);
        return r;
      });
      const kgs = G.grids.map((g, i) => D4.tag(stage, { text: `${g.kg} kg`, tone: TONES[i], solid: true, fs: 30 }));
      const drops = G.grids.map(() => D4.packet(stage, { text: "kWh", tone: "orange" }));
      const fair = ["boundary", "grid", "time period"].map((text, i) =>
        D4.tag(stage, { x: XS[i], y: 586, text, tone: "blue", fs: 30 }),
      );
      return (t) => {
        uses.set({ k: ramp(t, 0.4, 0.9) });
        kwh.set({ k: ramp(t, 1.4, 1.9) });
        cols.forEach((c, i) => c.set({ k: ramp(t, 3.6 + 0.3 * i, 4.1 + 0.3 * i) }));
        V.show(base, ramp(t, 3.6, 4.0));
        drops.forEach((d, i) => {
          const k = ramp(t, 5.0 + 0.3 * i, 6.2 + 0.3 * i, E.inOut);
          d.set({ x: lerp(680, XS[i], k), y: lerp(110, 250, k), k: k > 0 && k < 1 ? 1 : 0 });
        });
        G.grids.forEach((g, i) => {
          const k = ramp(t, 7.2 + 0.3 * i, 8.0 + 0.3 * i, E.out);
          const h = Math.max(0, g.kg * PX * k);
          bars[i].setAttribute("y", (BASE - h).toFixed(1));
          bars[i].setAttribute("height", h.toFixed(1));
          V.show(bars[i], h > 1 ? 1 : 0);
          kgs[i].set({ x: XS[i], y: BASE - g.kg * PX - 30, k: ramp(t, 8.0 + 0.3 * i, 8.4 + 0.3 * i) });
        });
        fair.forEach((f, i) => f.set({ k: ramp(t, 10.2 + 0.4 * i, 10.6 + 0.4 * i) }));
      };
    },
  });
})();
