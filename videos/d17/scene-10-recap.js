/* Lecture 17 (ds-17) · scene 10-recap: three rows, each a small pictogram that plays once and holds, and one bold line
   (bare). Same layout as the lecture 16 recap. Rows slide in at 0.8 / 1.9 / 3.0; each pictogram runs on its row's own clock
   (q = t − row time) and is finished by q 2.6; 6.0 the call to action 'Next: Workshop 17.W'.
   Row 1 (purple): three small pass blocks (one blue, two purple) slide together q 1.0-1.8 and become one orange block (6ND).
   Row 2 (red): three bars 150 / 100 / 60 (D17.PIPE); the slowest is red; q 1.0-1.6 it doubles, q 1.6 the new slowest
          (memory) turns red, q 1.8-2.4 it doubles too, and the accelerators turn red again: the bottleneck moved twice.
   Row 3 (green): three CO₂ bars (D17.GRID: 50, 250, 700 kg) grow q 1.0-2.0 in green, grey and red over one base line. */
(function () {
  const V = window.VID;
  const D4 = V.d4;
  const D17 = V.d17;
  const L5 = V.l5;
  const { ramp, lerp, ease: E } = V;
  const T = D4.tone;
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
  const CTA_AT = 6.0;
  const rect = (svg, tone) =>
    svg.appendChild(V.s("rect", { rx: 8, "stroke-width": 3, fill: T(tone).c, stroke: T(tone).lip }));
  const put = (r, x, y, w, h) => {
    r.setAttribute("x", f1(x));
    r.setAttribute("y", f1(y));
    r.setAttribute("width", f1(Math.max(0, w)));
    r.setAttribute("height", f1(Math.max(0, h)));
  };
  const paint = (r, tone) => {
    r.style.fill = T(tone).c;
    r.style.stroke = T(tone).lip;
  };

  // ---------- row 1: three passes make 6ND ----------
  function workRow(pic) {
    const svg = L5.svg(pic, PIC.w, PIC.h);
    const parts = ["blue", "purple", "purple"].map((tone) => rect(svg, tone));
    const total = rect(svg, "orange");
    return (q) => {
      const k = ramp(q, 1.0, 1.8, E.inOut);
      parts.forEach((r, i) => {
        put(r, lerp(14 + i * 110, 70 + i * 66, k), 40, lerp(92, 66, k), 60);
        V.show(r, 1 - ramp(q, 1.8, 2.1));
      });
      put(total, 70, 40, 198, 60);
      V.show(total, ramp(q, 1.8, 2.1));
    };
  }

  // ---------- row 2: the bottleneck moves ----------
  function pipeRow(pic) {
    const S = D17.PIPE.steps;
    const svg = L5.svg(pic, PIC.w, PIC.h);
    const bars = [0, 1, 2].map(() => rect(svg, "purple"));
    const PX = 300 / 240;
    return (q) => {
      const k1 = ramp(q, 1.0, 1.6, E.inOut);
      const k2 = ramp(q, 1.8, 2.4, E.inOut);
      const step = k2 >= 1 ? 2 : k1 >= 1 ? 1 : 0;
      bars.forEach((r, i) => {
        const v = lerp(lerp(S[0].caps[i], S[1].caps[i], k1), S[2].caps[i], k2);
        put(r, 16, 12 + i * 42, v * PX * 0.8, 32);
        paint(r, S[step].slow === i && (k1 === 0 || k1 >= 1) && (k2 === 0 || k2 >= 1) ? "red" : "purple");
      });
    };
  }

  // ---------- row 3: energy is not carbon ----------
  function carbonRow(pic) {
    const G = D17.GRID.grids;
    const svg = L5.svg(pic, PIC.w, PIC.h);
    svg.appendChild(V.s("line", { x1: 20, x2: 320, y1: 130, y2: 130, stroke: T("grey").c, "stroke-width": 3 }));
    const tones = ["green", "grey", "red"];
    const bars = G.map((g, i) => rect(svg, tones[i]));
    return (q) => {
      G.forEach((g, i) => {
        const h = (g.kg / 700) * 110 * ramp(q, 1.0 + 0.2 * i, 1.6 + 0.2 * i, E.out);
        put(bars[i], 50 + i * 90, 130 - h, 60, h);
        V.show(bars[i], h > 1 ? 1 : 0);
      });
    };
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
      const mascot = V.mascot("pebble", { size: 150, mood: "love" });
      mascot.style.left = "850px";
      mascot.style.top = "48px";
      stage.append(kicker, head, mascot);

      const rows = [
        ["purple", "Training work: about 6ND.\nInference repeats on\nevery use", workRow],
        ["red", "The slowest stage sets\nthe pace: fix it, then\nfind the next", pipeRow],
        ["green", "Energy is not carbon:\nmeasure the whole system,\nkeep it small", carbonRow],
      ].map(([tone, text, make], i) => {
        const card = V.h("div", { class: `v-card plain c-${tone}`, style: box(CARD.x, CARD.tops[i], CARD.w, CARD.h) });
        const pic = V.h("div", {
          style: { ...box(PIC.x, PIC.y, PIC.w, PIC.h), transform: `scale(${PIC.zoom})`, transformOrigin: "0 0" },
        });
        const label = V.h("div", {
          class: "v-text big",
          text,
          style: {
            left: "420px",
            top: "0",
            height: "174px",
            display: "flex",
            alignItems: "center",
            whiteSpace: "pre",
            fontSize: "32px",
            lineHeight: "1.2",
          },
        });
        card.append(pic, label);
        stage.append(card);
        return { card, label, update: make(pic) };
      });

      const cta = V.h("div", {
        class: "v-tag solid c-blue",
        text: "Next: Workshop 17.W",
        style: {
          position: "relative",
          display: "flex",
          alignItems: "center",
          fontSize: "34px",
          padding: "8px 34px 10px",
        },
      });
      const ctaBar = V.h("div", {
        style: { ...box(0, 904, 1080, 80), display: "flex", justifyContent: "center", alignItems: "center" },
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
          r.update(t - APPEAR[i]);
        });
        const c = ramp(t, CTA_AT, CTA_AT + 0.6, E.pop);
        V.place(cta, { s: 0.8 + 0.2 * c, o: ramp(t, CTA_AT, CTA_AT + 0.3) });
      };
    },
  });
})();
