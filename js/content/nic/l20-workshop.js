/* l20-workshop: Lecture 20 workshop 20.W, Juniper's world workshop (no code): sort CA properties, build an elementary rule by tapping patterns, watch a glider walk and carve a cave. Demos come from l20-01.js (NIC.shared.nicL20). */
(function () {
  const N = NIC;
  const { qs, qsa, takeaways, header } = N;
  const L = N.LESSONS,
    F = N.fig;
  const sh = NIC.shared.nicL20;
  const { C, pr, card, ecaDemo, lifeDemo, caveDemo } = sh;

  /** A tap-to-sort card: tap an item, then tap the bucket it belongs to. */
  function sorter(stage, api, { title, id, buckets, items, done }) {
    let pick = -1;
    const placed = items.map(() => false);
    const c = card(
      stage,
      title,
      `<div class="nw20-chips" data-i></div><div class="controls" data-b></div><p class="nw20-note" data-n aria-live="polite">Tap a card, then tap where it belongs.</p>`,
    );
    const draw = () => {
      qs("[data-i]", c).innerHTML = items
        .map(
          ([t, b], i) =>
            `<button class="btn small nw20-chip${placed[i] ? " ok" : ""}${pick === i ? " primary" : ""}" data-k="${i}" ${placed[i] ? "disabled" : ""}>${t}${placed[i] ? ` <small>→ ${buckets[b]}</small>` : ""}</button>`,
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
      title: "Which property?",
      id: "props",
      buckets: ["Localism", "Parallelism", "Homogeneity"],
      items: [
        ["A cell only looks at the cells next to it", 0],
        ["Far-away cells have no direct effect", 0],
        ["Every cell updates at the same moment", 1],
        ["New states use the old configuration", 1],
        ["One rule book for the whole grid", 2],
        ["Edge cells follow the same rules as the middle", 2],
      ],
      done: "All six sorted: neighbours only, all at once, same rules everywhere.",
    });
    let ruleWon = false;
    ecaDemo(stage, life, {
      title: "Build rule 184",
      onStat: ({ rule }) => {
        if (!ruleWon && rule === 184) {
          ruleWon = true;
          api.say("Rule 184 built by hand: eight on-or-off choices make one of the 256 elementary rules.", "happy");
          api.done("rule");
        }
      },
    });
    let gliderWon = false;
    lifeDemo(stage, life, {
      title: "Walk the glider",
      onStat: ({ gen, alive, preset, edited }) => {
        if (!gliderWon && preset === "glider" && !edited && gen >= 8 && alive === 5) {
          gliderWon = true;
          api.say(`Generation ${gen}: still five cells, still a glider, now further along the grid.`, "happy");
          api.done("glider");
        }
      },
    });
    let caveWon = false;
    caveDemo(stage, life, {
      title: "Carve Juniper's cave",
      onStat: ({ steps, rock }) => {
        if (!caveWon && steps >= 4) {
          caveWon = true;
          api.say(`${steps} rule steps: the noise has clumped into walls and caves, ${rock}% rock.`, "happy");
          api.done("cave");
        }
      },
    });
  }

  N.register({
    id: "l20-wlab",
    lecture: 20,
    order: 90,
    num: "20.W",
    workshop: true,
    title: "Workshop: Juniper's world workshop",
    blurb: "No code. Sort CA properties, build an elementary rule by hand, walk a glider and carve a cave.",
    render(root, life) {
      root.appendChild(header(this, ""));
      N.workshop(root, life, {
        who: "sprout",
        intro:
          "Four cards for Moss Caves: a <b>sorting</b> card, a <b>one-line automaton</b>, the <b>Game of Life</b> and the <b>cave generator</b>.",
        missions: [
          {
            id: "props",
            t: "Sort the properties",
            d: "In <b>Which property?</b>, tap each card and then <b>Localism</b>, <b>Parallelism</b> or <b>Homogeneity</b>.",
            hint: "Neighbours only, all at once, or the same rules everywhere?",
          },
          {
            id: "rule",
            t: "Build rule 184",
            d: "In <b>Build rule 184</b>, tap patterns to flip their outputs until the rule number reads 184.",
            hint: "184 needs patterns 111, 101, 100 and 011 on, the rest off. From rule 90, flip 111, 110, 101 and 001.",
          },
          {
            id: "glider",
            t: "Walk the glider",
            d: "In <b>Walk the glider</b>, keep <b>Glider</b> and run at least 8 generations without tapping any cell.",
            hint: "Press <b>Next generation</b> 8 times, or <b>10 generations</b> once.",
          },
          {
            id: "cave",
            t: "Carve the cave",
            d: "In <b>Carve Juniper's cave</b>, apply the rule at least 4 times.",
            hint: "Press <b>Apply 4 times</b>.",
          },
        ],
        build,
      });
      root.appendChild(
        pr(
          "l20-wlab-1",
          "In <b>Walk the glider</b>, the glider reaches the right edge. What happens next? | It comes back in on the left, since the grid wraps | It stops dead against the right-hand wall | It is deleted and the grid stays empty | The grid is toroidal, so the glider carries on from the opposite edge.",
        ),
      );
      root.appendChild(
        takeaways(
          [
            "Every CA is <b>local</b>, <b>parallel</b> and <b>homogeneous</b>.",
            "An elementary rule is just 8 on-or-off choices: 256 rules in all.",
            "The same few rules make gliders, chaos and whole cave levels.",
          ],
          "Small rules, big worlds.",
        ),
      );
    },
  });

  L["l20-wlab"] = {
    sum: "Sort CA properties (localism, parallelism, homogeneity), build elementary rule 184 by tapping patterns, run a glider in the Game of Life and carve a cave level with the rock-if-T-at-least-5 rule.",
    steps: [
      {
        t: "The workshop",
        b: `<p>Four cards, one goal: help Juniper grow the world of Moss Caves from rules instead of drawing it by hand.</p>`,
        v: F.flow(["Sort", "Build a rule", "Walk a glider", { t: "Carve a cave", c: "teal" }]),
        c: C(
          "Juniper changes the rule for one corner of the grid only. Which property of CA is lost? | Homogeneity | Localism | Parallelism | Homogeneity means one set of rules everywhere; a special corner breaks it.",
        ),
      },
      {
        t: "What we are testing",
        b: `<p>Each card shows the same idea at a different size: a cell looks at its neighbours, every cell changes at once, and patterns appear that no single rule describes.</p>`,
        v: F.compare(
          { title: "The rule", c: "blue", body: "Tiny, local, the same for every cell." },
          { title: "The result", c: "teal", body: "Triangles, gliders, chaos, whole caves." },
        ),
      },
    ],
    guide: ["Work through the four missions in the workshop."],
  };
})();
