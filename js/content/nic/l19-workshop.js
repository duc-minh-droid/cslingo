/* l19-workshop: Lecture 19 workshop 19.W, Wren's map room (no code): sort supervised and unsupervised jobs, train the paint wall, tie a knot on purpose and then unfold a map flat. Demos come from l19-01.js (NIC.shared.nicL19). */
(function () {
  const N = NIC;
  const { qs, qsa, takeaways, header } = N;
  const L = N.LESSONS,
    F = N.fig;
  const sh = NIC.shared.nicL19;
  const { C, pr, card, wallDemo, unfoldDemo } = sh;

  /** A tap-to-sort card: tap an item, then tap the bucket it belongs to. */
  function sorter(stage, api, { title, id, buckets, items, done }) {
    let pick = -1;
    const placed = items.map(() => false);
    const c = card(
      stage,
      title,
      `<div class="nw19-chips" data-i></div><div class="controls" data-b></div><p class="nw19-note" data-n aria-live="polite">Tap a card, then tap where it belongs.</p>`,
    );
    const draw = () => {
      qs("[data-i]", c).innerHTML = items
        .map(
          ([t, b], i) =>
            `<button class="btn small nw19-chip${placed[i] ? " ok" : ""}${pick === i ? " primary" : ""}" data-k="${i}" ${placed[i] ? "disabled" : ""}>${t}${placed[i] ? ` <small>→ ${buckets[b]}</small>` : ""}</button>`,
        )
        .join("");
      qsa("[data-k]", c).forEach((b) => (b.onclick = () => ((pick = +b.dataset.k), draw())));
    };
    qs("[data-b]", c).innerHTML = buckets.map((b, i) => `<button class="btn" data-g="${i}">${b}</button>`).join("");
    qsa("[data-g]", c).forEach(
      (g) =>
        (g.onclick = () => {
          if (pick < 0) return api.say("Tap a card first, then the place it belongs.");
          const [t, b] = items[pick];
          if (+g.dataset.g !== b) {
            api.say(`Not quite: think again about "${t}".`);
            return;
          }
          placed[pick] = true;
          pick = -1;
          draw();
          qs("[data-n]", c).innerHTML = `${placed.filter(Boolean).length} of ${items.length} sorted.`;
          if (placed.every(Boolean)) {
            api.say(done, "happy");
            api.done(id);
          }
        }),
    );
    draw();
  }

  function build(stage, api, life) {
    sorter(stage, api, {
      title: "Teacher or no teacher?",
      id: "sort",
      buckets: ["Supervised", "Unsupervised"],
      items: [
        ["Photos of paints, each with its name", 0],
        ["House prices with the sale price given", 0],
        ["Predict a label from labelled examples", 0],
        ["Group tins by colour, no names given", 1],
        ["Find clusters of similar countries", 1],
        ["Arrange songs so similar ones sit together", 1],
      ],
      done: "All six sorted. Targets given: supervised. Inputs only: unsupervised, the SOM's world.",
    });
    let wallWon = false;
    wallDemo(stage, life, {
      title: "Paint the wall in order",
      onStat: ({ steps, mode, used }) => {
        if (!wallWon && mode === "coop" && steps >= 300) {
          wallWon = true;
          api.say(
            `Trained: ${used} of 8 paints have their own hook, and neighbouring hooks hold similar colours.`,
            "happy",
          );
          api.done("wall");
        }
      },
    });
    let knot = false,
      flat = false;
    unfoldDemo(stage, life, {
      title: "Knot or flat?",
      onStat: ({ steps, folds, start }) => {
        if (!knot && start === "bad" && steps >= 160 && folds > 0) {
          knot = true;
          api.say(
            `After ${steps} steps the twisted map still has ${folds} folded squares. The neighbourhood shrank before it could untwist.`,
          );
          api.done("knot");
        }
        if (!flat && start === "good" && steps >= 160 && folds === 0) {
          flat = true;
          api.say(`${steps} steps from a good start: no folds, the map lies flat over the square.`, "happy");
          api.done("flat");
        }
      },
    });
  }

  N.register({
    id: "l19-wlab",
    lecture: 19,
    order: 90,
    num: "19.W",
    workshop: true,
    title: "Workshop: Wren's map room",
    blurb: "No code. Sort learning jobs, train the paint wall, tie a knot on purpose and unfold a map flat.",
    render(root, life) {
      root.appendChild(header(this, ""));
      N.workshop(root, life, {
        who: "sprout",
        intro:
          "Three cards for Wren's paint shop: a <b>sorting</b> card, the <b>paint wall</b> and an <b>unfolding map</b>.",
        missions: [
          {
            id: "sort",
            t: "Teacher or no teacher",
            d: "In <b>Teacher or no teacher?</b>, tap each job and then <b>Supervised</b> or <b>Unsupervised</b>.",
            hint: "Ask: does every example come with the right answer?",
          },
          {
            id: "wall",
            t: "Paint the wall",
            d: "With <b>Neighbours move too</b> on, press <b>Train to the end</b> (300 paints).",
            hint: "If you switched to Winner only, switch back: that restarts the wall.",
          },
          {
            id: "knot",
            t: "Tie a knot",
            d: "In <b>Knot or flat?</b>, choose <b>Bad start</b> and run at least 160 steps.",
            hint: "Press <b>40 steps</b> four times and watch the folded squares.",
          },
          {
            id: "flat",
            t: "Lay it flat",
            d: "Now choose <b>Good start</b> and run at least 160 steps until no squares are folded.",
            hint: "Switching start resets the map; press <b>40 steps</b> four times.",
          },
        ],
        build,
      });
      root.appendChild(
        pr(
          "l19-wlab-1",
          "In <b>Paint the wall in order</b>, why do hooks next to each other end up with similar colours? | Each paint also pulls the winner's neighbours | Wren sorts the hooks by hand after training | Every paint is hung on every hook equally | Co-operation moves the whole neighbourhood towards each input, so neighbours learn similar weights.",
        ),
      );
      root.appendChild(
        takeaways(
          [
            "A SOM is <b>unsupervised</b>: it orders data with no targets.",
            "Competition finds the <b>BMU</b>; co-operation moves its <b>neighbourhood</b>, which builds the map.",
            "A bad start plus a fast-shrinking neighbourhood leaves a <b>knot</b>.",
          ],
          "Compete, co-operate, shrink slowly.",
        ),
      );
    },
  });

  L["l19-wlab"] = {
    sum: "Sort supervised and unsupervised jobs, train a colour SOM to order a wall of hooks, then compare a bad start that knots with a good start that unfolds flat.",
    steps: [
      {
        t: "The map room",
        b: `<p>Three cards, one goal: help Wren build a wall where similar paints hang together. First check which jobs need a teacher, then train the wall, then see what a bad start does to a map.</p>`,
        v: F.flow(["Sort", "Paint the wall", "Tie a knot", { t: "Lay it flat", c: "teal" }]),
        c: C(
          "Which of these is an unsupervised job? | Grouping tins by colour with no names given | Predicting a paint's name from labelled photos | Learning prices from sales with prices given | Unsupervised learning has inputs only and looks for regularities, such as groups of similar tins.",
        ),
      },
      {
        t: "What we are testing",
        b: `<p>The wall shows <b>co-operation</b> at work: compare it with <b>Winner only</b>. The unfolding card shows why the <b>start</b> and the <b>shrinking schedule</b> matter.</p>`,
        v: F.compare(
          { title: "Good start", c: "teal", body: "Small random weights, neighbourhood shrinks slowly." },
          { title: "Bad start", c: "amber", body: "Twisted weights, neighbourhood collapses fast." },
        ),
      },
    ],
    guide: ["Work through the four missions in the workshop."],
  };
})();
