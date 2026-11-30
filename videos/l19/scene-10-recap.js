/* Lecture 19 · Self-organising maps, scene 10-recap: three rows, each a small animated pictogram and one bold line (bare
   scene). Story (local seconds): 0.1 title and Sprout, rows slide in at 0.8 / 1.9 / 3.0, each pictogram starts 0.4 s after
   its row, 4.2-4.8 the call to action 'Next: Workshop 19.W'. Every pictogram plays once and holds its finished frame; all
   are done by 6.5 s.
   Row 1 (green): a paint and three hooks; the line to the nearest hook turns green.
   Row 2 (orange): a row of seven grey hooks; the middle one turns red, then its neighbours blush towards it.
   Row 3 (purple): a 5 by 5 net unfolds from bunched to flat (L19.NET.good, 0 to 160 steps). */
(function () {
  const V = window.VID;
  const L13 = V.l13;
  const L18 = V.l18;
  const L19 = V.l19;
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

  // ---------- row 1: nearest hook wins ----------
  function winRow(pic) {
    const svg = L5.svg(pic, PIC.w, PIC.h);
    const HY = [14, 54, 94];
    const lines = HY.map((y) => L18.line(svg, [80, 70], [230, y + 16], "grey", 5));
    const p = L18.rect(svg, { x: 20, y: 40, w: 60, h: 60, rx: 12, tone: "grey", fill: "dim", sw: 3 });
    p.style.fill = L19.rgb([0.9, 0.2, 0.2]);
    const hooks = [
      [0.8, 0.3, 0.25],
      [0.3, 0.7, 0.3],
      [0.25, 0.3, 0.8],
    ].map((w, i) => {
      const r = L18.rect(svg, { x: 230, y: HY[i], w: 34, h: 34, rx: 7, tone: "grey", fill: "dim", sw: 3 });
      r.style.fill = L19.rgb(w);
      return r;
    });
    DONE.row1 = 1.6;
    return (q) => {
      const won = q > 1.0;
      V.place(p, { o: ramp(q, 0, 0.2) });
      hooks.forEach((h, i) => V.place(h, { o: ramp(q, 0.1 + 0.1 * i, 0.3 + 0.1 * i) }));
      lines.forEach((l, i) => {
        L18.op(l, ramp(q, 0.3, 0.6) * (i && won ? 0.3 : 1));
        l.style.stroke = !i && won ? L13.tone("green").c : "var(--line-2)";
      });
      hooks[0].style.stroke = won ? L13.tone("green").c : "var(--line-2)";
      hooks[0].setAttribute("stroke-width", won ? 7 : 3);
    };
  }

  // ---------- row 2: neighbours move too ----------
  function coopRow(pic) {
    const svg = L5.svg(pic, PIC.w, PIC.h);
    const cells = Array.from({ length: 7 }, (_, i) =>
      L18.rect(svg, { x: 10 + i * 46, y: 48, w: 38, h: 44, rx: 7, tone: "grey", fill: "dim", sw: 3 }),
    );
    DONE.row2 = 1.6;
    return (q) => {
      cells.forEach((c, i) => {
        const d = Math.abs(i - 3);
        const k =
          d === 0 ? ramp(q, 0.4, 0.8) : d === 1 ? 0.6 * ramp(q, 0.9, 1.3) : d === 2 ? 0.3 * ramp(q, 1.2, 1.6) : 0;
        c.style.fill = L19.rgb([0.55 + 0.35 * k, 0.55 - 0.35 * k, 0.55 - 0.35 * k]);
        const tone = d === 0 && q > 0.4 ? "green" : d > 0 && d <= 2 && q > 0.9 ? "orange" : "";
        c.style.stroke = tone ? L13.tone(tone).c : "var(--line-2)";
        L18.op(c, ramp(q, 0, 0.3));
      });
    };
  }

  // ---------- row 3: the net unfolds ----------
  function netRow(pic) {
    const svg = L5.svg(pic, PIC.w, PIC.h);
    const net = L19.net(svg, 100, 4, 132, 5);
    const G = L19.NET.good;
    DONE.row3 = 1.8;
    return (q) => net.set(L19.mix(G[0], G[160], ramp(q, 0.2, 1.8, E.inOut)), ramp(q, 0, 0.2), "purple");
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
        ["green", "Nearest hook\nwins the paint", winRow],
        ["orange", "Neighbours move\ntoo: a map forms", coopRow],
        ["purple", "Shrink slowly,\nor it knots", netRow],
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
        text: "Next: Workshop 19.W",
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
