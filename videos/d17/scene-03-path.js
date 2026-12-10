/* Lecture 17 (ds-17) · scene 3 (FROM PROMPT TO ANSWER): one request's path, where the wait comes from, and a queue at peak
   (lesson 17.1). Four boxes in a row: Prompt (grey), Service (blue), Model (purple), Answer (green), arrows between.
   Story (local seconds): 0.4-1.6 boxes and arrows pop in turn; 1.8-6.2 a blue packet rides Prompt to Service to Model to
   Answer; 6.6 / 7.2 / 7.8 three grey tags under the row: 'network', 'queueing', 'generation'; 9.8-11.6 six red packets
   pile up in a stack under the Service box and the 'queueing' tag turns red. */
(function () {
  const V = window.VID;
  const D4 = V.d4;
  const D16 = V.d16;
  const { ramp, lerp, ease: E } = V;
  const seq = D4.seq;
  const XS = [117, 351, 585, 819];
  const Y = 200;

  V.scene({
    kicker: "FROM PROMPT TO ANSWER",
    title: ["Where does the", "wait come from?"],
    dur: 13,
    caps: [
      [0.4, 3.4, "A prompt goes to the service, which queues and routes it."],
      [3.6, 6.4, "The model generates the answer, and it travels back."],
      [6.6, 9.6, "The wait adds up: network, queueing and generation."],
      [9.8, 12.6, "At peak time, requests pile up in the queue."],
    ],
    build(stage) {
      const svg = D4.svg(stage);
      const arrows = [0, 1, 2].map((i) =>
        D16.arrow(svg, [XS[i] + 98, Y], [XS[i + 1] - 98, Y], { tone: "grey", w: 6, head: 18 }),
      );
      const boxes = [
        ["Prompt", "a question", "grey"],
        ["Service", "queue, route", "blue"],
        ["Model", "generates", "purple"],
        ["Answer", "sent back", "green"],
      ].map(([title, sub, tone], i) => D16.box(stage, { x: XS[i], y: Y, w: 196, h: 140, title, sub, tone }));
      const pk = D4.packet(stage, { text: "Q", tone: "blue" });
      const why = [
        ["network", 117],
        ["queueing", 351],
        ["generation", 585],
      ].map(([text, x]) => D4.tag(stage, { x, y: 340, text, tone: "grey", fs: 30 }));
      const pile = [0, 1, 2, 3, 4, 5].map(() => D4.packet(stage, { text: "Q", tone: "red" }));
      return (t) => {
        boxes.forEach((b, i) => b.set({ k: ramp(t, 0.4 + 0.3 * i, 0.8 + 0.3 * i) }));
        arrows.forEach((a, i) => a.set({ k: ramp(t, 0.6 + 0.3 * i, 1.0 + 0.3 * i, E.inOut) }));
        const f = ramp(t, 1.8, 6.2, E.inOut) * 3;
        const seg = Math.min(2, Math.floor(f));
        const x = lerp(XS[seg], XS[seg + 1], f - seg);
        pk.set({ x, y: Y - 100, k: t >= 1.8 && t < 6.4 ? 1 : 0 });
        why.forEach((g, i) => {
          const red = i === 1 && t >= 10.4;
          g.set({ k: ramp(t, 6.6 + 0.6 * i, 7.0 + 0.6 * i), tone: red ? "red" : "grey", solid: red });
        });
        pile.forEach((p, i) => {
          const k = seq(t, 9.8, 0.3, 0.4, i);
          p.set({
            x: 255 + (i % 3) * 96,
            y: lerp(Y + 60, 440 + Math.floor(i / 3) * 62, E.out(k)),
            k: k > 0 ? 1 : 0,
          });
        });
      };
    },
  });
})();
