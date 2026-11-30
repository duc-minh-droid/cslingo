/* Lecture 20 · Artificial life and cellular automata, scene 09-recap: three rows, each a small animated pictogram and one
   bold line (bare scene). Story (local seconds): 0.1 title and Sprout, rows slide in at 0.8 / 1.9 / 3.0, each pictogram
   starts 0.4 s after its row, 4.2-4.8 the call to action 'Next: Workshop 20.W'. Every pictogram plays once and holds its
   finished frame; all are done by 6.5 s.
   Row 1 (blue): a row of seven cells; all of them switch together (parallel update).
   Row 2 (purple): a glider steps through four generations on a small grid.
   Row 3 (orange): the cave map smooths from noise to caves (L20.CAVE 0 to 4). */
(function () {
  const V = window.VID;
  const L13 = V.l13;
  const L20 = V.l20;
  const L5 = V.l5;
  const { ramp, ease: E } = V;
  const f1 = (n) => n.toFixed(1);

  const box = (x, y, w, h) => ({
    position: "absolute",
    left: `${f1(x)}px`,
    top: `${f1(y)}px`,
    width: `${f1(w)}px`,
    height: `${f1(h)}px`,
  });
  const CARD = { x: 72, w: 936, h: 180, tops: [240, 444, 648] };
  const APPEAR = [0.8, 1.9, 3.0];
  const PIC = { x: 16, y: 10, w: 340, h: 140, zoom: 1.1 };
  const START = APPEAR.map((a) => a + 0.4);
  const CTA_AT = 4.2;
  const DONE = {};

  // ---------- row 1: every cell at once ----------
  function allRow(pic) {
    const svg = L5.svg(pic, PIC.w, PIC.h);
    const g = L20.grid(svg, 10, 20, 7, 2, 44);
    const A = [0, 1, 0, 0, 1, 1, 0],
      B = [1, 0, 1, 1, 0, 1, 1];
    DONE.row1 = 1.4;
    return (q) => g.set([A, q > 1.0 ? B : A.map(() => 0)], { on: "blue", k: ramp(q, 0, 0.3) });
  }

  // ---------- row 2: a glider walks ----------
  function lifeRow(pic) {
    const svg = L5.svg(pic, PIC.w, PIC.h);
    const g = L20.grid(svg, 60, 0, 8, 6, 23);
    DONE.row2 = 1.8;
    return (q) => {
      const n = Math.max(0, Math.min(4, Math.floor(q / 0.4)));
      g.set(
        L20.GLIDER[n].slice(0, 6).map((r) => r.slice(0, 8)),
        { k: ramp(q, 0, 0.3) },
      );
    };
  }

  // ---------- row 3: noise becomes caves ----------
  function caveRow(pic) {
    const svg = L5.svg(pic, PIC.w, PIC.h);
    const g = L20.grid(svg, 0, 4, 30, 18, 7.5);
    DONE.row3 = 1.8;
    return (q) => g.set(L20.CAVE[Math.max(0, Math.min(4, Math.floor(q / 0.4)))], { on: "orange", k: ramp(q, 0, 0.3) });
  }

  V.scene({
    bare: true,
    dur: 9,
    build(stage) {
      const head = V.h("div", {
        class: "v-title-line",
        text: "Remember",
        style: { position: "absolute", left: "72px", top: "108px", fontSize: "76px" },
      });
      const kicker = V.h("div", { class: "v-kicker", text: "RECAP" });
      const mascot = V.mascot("sprout", { size: 168, mood: "love" });
      mascot.style.left = "840px";
      mascot.style.top = "38px";
      stage.append(kicker, head, mascot);

      const rows = [
        ["blue", "Simple rules,\nevery cell at once", allRow],
        ["purple", "Two Life rules\nmake gliders", lifeRow],
        ["orange", "One local rule\ncarves caves", caveRow],
      ].map(([tone, text, make], i) => {
        text.split("\n").forEach((line) => {
          if (line.length > 22) throw new Error(`recap: "${line}" is longer than 22 characters`);
        });
        const card = V.h("div", { class: `v-card plain c-${tone}`, style: box(CARD.x, CARD.tops[i], CARD.w, CARD.h) });
        const pic = V.h("div", {
          style: { ...box(PIC.x, PIC.y, PIC.w, PIC.h), transform: `scale(${PIC.zoom})`, transformOrigin: "0 0" },
        });
        const label = V.h("div", {
          class: "v-text big",
          text,
          style: {
            left: "440px",
            top: "0",
            height: "174px",
            display: "flex",
            alignItems: "center",
            whiteSpace: "pre",
            fontSize: "36px",
            lineHeight: "1.2",
          },
        });
        card.append(pic, label);
        stage.append(card);
        return { card, label, update: make(pic) };
      });
      const ends = [DONE.row1, DONE.row2, DONE.row3].map((d, i) => START[i] + d);
      L13.same(
        ends.every((e) => e <= 6.5),
        true,
        `recap: every pictogram is finished by 6.5 s (${ends.map((e) => e.toFixed(1)).join(", ")})`,
      );

      const cta = V.h("div", {
        class: "v-tag solid c-blue",
        text: "Next: Workshop 20.W",
        style: {
          position: "relative",
          display: "flex",
          alignItems: "center",
          fontSize: "34px",
          padding: "8px 34px 10px",
        },
      });
      const ctaBar = V.h("div", {
        style: { ...box(0, 864, 1080, 80), display: "flex", justifyContent: "center", alignItems: "center" },
      });
      ctaBar.append(cta);
      stage.append(ctaBar);

      return (t) => {
        V.place(kicker, { y: (1 - ramp(t, 0.05, 0.45)) * 10, o: ramp(t, 0.05, 0.45) });
        V.place(head, { y: (1 - ramp(t, 0.1, 0.6)) * 20, o: ramp(t, 0.1, 0.6) });
        const m = ramp(t, 0.2, 0.9, E.pop);
        V.place(mascot, {
          y: (1 - m) * 30 + 6 * Math.sin((2 * Math.PI * t) / 2.6),
          r: 3 * Math.sin((2 * Math.PI * t) / 3.2 + 1),
          s: 0.7 + 0.3 * m,
          o: ramp(t, 0.2, 0.5),
        });
        rows.forEach((r, i) => {
          const k = ramp(t, APPEAR[i], APPEAR[i] + 0.5);
          V.place(r.card, { y: (1 - k) * 36, o: k });
          const kl = ramp(t, APPEAR[i] + 0.15, APPEAR[i] + 0.65);
          V.place(r.label, { x: (1 - kl) * 24, o: kl });
          r.update(t - START[i]);
        });
        const c = ramp(t, CTA_AT, CTA_AT + 0.6, E.pop);
        V.place(cta, { s: 0.8 + 0.2 * c, o: ramp(t, CTA_AT, CTA_AT + 0.3) });
      };
    },
  });
})();
