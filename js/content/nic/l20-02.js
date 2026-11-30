/* l20-02: Lecture 20 lessons 20.1 to 20.3: a world made of cells, neighbourhoods and topology, and parallel state transition rules with Wolfram's elementary CA (demo). Figures and demos come from l20-01.js (NIC.shared.nicL20). */
(function () {
  const N = NIC;
  const { takeaways, header } = N;
  const L = N.LESSONS,
    F = N.fig;
  const sh = NIC.shared.nicL20;
  const { C, pr, gridSvg, fiveFig, hoodFig, ecaNext, ecaDemo } = sh;

  // ---------- 20.1 a world made of cells (no demo) ----------
  N.register({
    id: "l20-cells",
    lecture: 20,
    order: 1,
    num: "20.1",
    title: "A world made of tiny squares",
    blurb:
      "Juniper wants a game world that builds itself. Meet cellular automata: grids of cells following simple local rules.",
    render(root) {
      root.appendChild(header(this, "Where cellular automata came from, and what one is made of."));
      root.appendChild(
        takeaways(
          [
            "Cellular automata (CA) were devised in the late <b>1940s</b> by <b>Stan Ulam</b> and <b>John von Neumann</b>.",
            "In artificial life they show <b>complex global behaviour emerging from local interactions</b> with simple rules.",
            "A CA is a <b>grid of cells</b>, each in one of a small, finite number of <b>states</b>, usually two: active or inactive.",
          ],
          "Simple rules, applied locally, everywhere: complex worlds.",
        ),
      );
    },
  });

  L["l20-cells"] = {
    sum: "Cellular automata were devised in the late 1940s by Stan Ulam and John von Neumann to represent a stylised universe with rules acting everywhere. In artificial life they demonstrate how complex global behaviour emerges from local interactions following simple rules, and they are used to simulate systems in chemistry, physics and biology. An automaton is a grid of cells, each in a small finite (normally binary) number of states.",
    steps: [
      {
        t: "Juniper's game that builds itself",
        b: `<p>Juniper is making a little game called <b>Moss Caves</b>. Drawing every cave wall and every patch of moss by hand would take months.</p><p>Instead, Juniper wants the world to <b>grow by itself</b> from a few simple rules, the way frost spreads across a window. The tool for that is a <b>cellular automaton</b>, and this lecture builds one step by step.</p>`,
        v: F.flow(["A few simple rules", "Applied to every square", { t: "A whole world appears", c: "teal" }]),
      },
      {
        t: "A toy universe from the 1940s",
        b: `<p>In the <b>late 1940s</b>, mathematician <b>Stan Ulam</b> and <b>John von Neumann</b> devised cellular automata as a <b>stylised universe</b>: a world where the same rules, like the laws of thermodynamics, act <b>everywhere at once</b>.</p><p>In <b>artificial life</b> they make a striking point: <b>complex global behaviour</b> can <b>emerge from local interactions</b> that follow <b>simple rules</b>. They have since been used to simulate systems in <b>chemistry, physics and biology</b>.</p>`,
        v: F.compare(
          { title: "Local", c: "blue", body: "Each cell looks only at the cells right next to it." },
          { title: "Global", c: "teal", body: "Patterns appear across the whole grid that no rule mentions." },
        ),
        c: C(
          "What do cellular automata show about artificial life? | Complex global behaviour can emerge from simple local rules | Complex behaviour always needs a central controller | Each cell must know the state of the whole grid | Every cell follows simple local rules, yet the grid as a whole can behave in complex ways.",
        ),
      },
      {
        t: "Cells and states",
        b: `<p>Think of a sheet of squared paper where every square is either coloured in or blank.</p><p>An <b>automaton</b> is a <b>grid of cells</b>. Each cell is in one of a <b>small, finite number of states</b>, normally <b>two</b> (binary). Here is a 5 by 5 automaton where each cell is either <b>active</b> or <b>inactive</b>. In Moss Caves, active can mean "moss" or "rock".</p>`,
        v: fiveFig(),
        c: C(
          "How many states does each cell usually have in a cellular automaton? | A small finite number, often two | An unlimited range of real numbers | Exactly as many as there are cells | A cell is in one of a small, finite set of states, normally binary: active or inactive.",
        ),
      },
    ],
  };

  // ---------- 20.2 neighbourhoods and topology (no demo) ----------
  N.register({
    id: "l20-hood",
    lecture: 20,
    order: 2,
    num: "20.2",
    title: "Who counts as a neighbour?",
    blurb: "von Neumann and Moore neighbourhoods, lines, grids and cubes, and worlds that wrap around.",
    render(root) {
      root.appendChild(header(this, "Neighbourhoods and the shape (topology) of the grid."));
      root.appendChild(
        takeaways(
          [
            "A cell's <b>neighbourhood</b> decides which cells it interacts with.",
            "<b>von Neumann</b>: the 4 cells up, down, left and right. <b>Moore</b>: all 8 surrounding cells.",
            "A CA can be 1D, 2D, 3D or more, and is often <b>toroidal</b>: edges wrap around to the other side.",
          ],
          "Four neighbours or eight, and a world with no edge.",
        ),
      );
    },
  });

  L["l20-hood"] = {
    sum: "Each cell has a neighbourhood that sets how far interactions reach. The two popular ones are von Neumann (4 orthogonal neighbours) and Moore (all 8 surrounding cells). An automaton can be 1D, 2D or 3D and beyond, and is often toroidal: cells wrap around to the other side.",
    steps: [
      {
        t: "Who you listen to",
        b: `<p>In a village, news reaches you from the people who live next door, not from the far side of town.</p><p>Each cell in a CA has a <b>neighbourhood</b> too. It sets <b>how far interactions reach</b>: a cell's next state depends only on the cells in its neighbourhood. Change the neighbourhood and the same rules can make a very different world.</p>`,
        v: F.flow(["My neighbours' states", "My own state", { t: "My next state", c: "teal" }]),
      },
      {
        t: "Four neighbours or eight",
        b: `<p>Two neighbourhoods are popular. The <b>von Neumann</b> neighbourhood is the <b>4 cells</b> up, down, left and right, like a rook moving one square. The <b>Moore</b> neighbourhood is <b>all 8</b> surrounding cells, diagonals included, like a chess king.</p><p>Juniper's cave rule will use the <b>Moore</b> neighbourhood.</p>`,
        v: hoodFig(),
        c: C(
          "A cell's rule looks at the cells to its north-east, north-west, south-east and south-west. Which neighbourhood includes those cells? | Moore | von Neumann | Neither, diagonals never count | Diagonal cells belong to the Moore neighbourhood (8 cells); von Neumann has only the 4 straight-line neighbours.",
        ),
      },
      {
        t: "Lines, sheets and cubes",
        b: `<p>A CA does not have to be a flat grid. It can be <b>1D</b>, a single line of cells, like beads on a string; <b>2D</b>, the grids we have seen; or <b>3D and beyond</b>. In theory there is <b>no limit</b> to the number of dimensions.</p><p>The 1D kind is small enough to study completely, which is what lesson 20.3 does.</p>`,
        v: gridSvg([[0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0]], {
          cs: 30,
          label: "A one-dimensional automaton: a single line of 12 cells, some active.",
        }),
      },
      {
        t: "A world with no edge",
        b: `<p>In some old video games, walk off the right of the screen and you come back on the left.</p><p>Automata are often <b>toroidal</b> in the same way: cells <b>wrap around</b> to the other side. A cell on the right edge counts the left-edge cells as neighbours, so no cell is short of neighbours and the edges behave like everywhere else. The shape is a <b>torus</b>, a doughnut.</p>`,
        v: F.cells(
          [{ v: "right edge", c: "amber" }, "→", { v: "wraps to", c: "dim" }, "→", { v: "left edge", c: "teal" }],
          { size: 70, says: "On a toroidal grid, stepping off the right edge brings you back on the left edge." },
        ),
        c: C(
          "On a toroidal grid, who are the neighbours of a cell in the top row? | Some cells in the bottom row, because it wraps | Nobody above it, so it has fewer neighbours | Only cells in its own row | Toroidal grids wrap around, so the bottom row sits just above the top row.",
        ),
      },
    ],
  };

  // ---------- 20.3 rules and elementary CA (demo) ----------
  N.register({
    id: "l20-rules",
    lecture: 20,
    order: 3,
    num: "20.3",
    title: "Everybody moves at once",
    blurb: "Transition rules, timesteps and parallel updates, then Wolfram's 256 one-line automata.",
    render(root, life) {
      root.appendChild(
        header(
          this,
          "A one-line automaton. Each new row is the next timestep. Every cell looks at itself and its two neighbours, and the eight patterns below say what it becomes.",
        ),
      );
      ecaDemo(root, life);
      root.appendChild(
        pr(
          "l20-rules-1",
          "Try <b>Rule 30</b> and compare it with <b>Rule 90</b>. How does Rule 30's pattern look? | Messy and irregular, with no neat repeat | A tidy, perfectly repeating set of triangles | Exactly the same picture as Rule 90 | Rule 30 looks chaotic even though its rule is just as simple as Rule 90's neat triangles.",
        ),
      );
      root.appendChild(
        takeaways(
          [
            "The CA changes in <b>discrete timesteps</b>; every cell is updated <b>in parallel</b> by the <b>state transition rules</b>.",
            "Each timestep's grid is a <b>system configuration</b>.",
            "Wolfram's <b>elementary CA</b>: 1D, binary, nearest neighbours: 8 patterns, so <b>256</b> possible rules.",
          ],
          "Read the old row, write the new row, all at once.",
        ),
      );
    },
  });

  L["l20-rules"] = {
    sum: "A CA changes in discrete timesteps. State transition rules give each cell's next state from its own state and its neighbours', and every cell is updated in parallel: all rules are applied before the automaton is updated. Each timestep is a system configuration. Wolfram's 256 elementary CA are 1D and binary and depend on the nearest neighbours: 2 × 2 × 2 = 8 patterns, each mapped to 0 or 1, gives 2⁸ = 256 rules.",
    steps: [
      {
        t: "Rules, ticks and parallel moves",
        b: `<p>Picture a stadium crowd doing a card stunt: on each whistle, every person looks at their neighbours' cards and decides what to hold up next. Nobody moves until the whistle.</p><p>A CA works like that. It changes in <b>discrete timesteps</b>. <b>State transition rules</b> give each cell's new state from its <b>own state</b> and its <b>neighbours' states</b>, and every cell is updated <b>in parallel</b>: the rules are applied to <b>every cell</b> before the grid changes.</p>`,
        v: F.flow([
          { t: "Configuration at t", s: "the whole grid now" },
          { t: "Apply rules to every cell", c: "amber" },
          { t: "Configuration at t + 1", c: "teal" },
        ]),
        c: C(
          "Why must every cell's new state be worked out before any cell changes? | So all cells use the same old configuration | So the leftmost cell can go first | So the rules can be different for each cell | Parallel update: every cell reads the timestep's configuration, then all change together.",
        ),
      },
      {
        t: "Snapshots in time",
        b: `<p>A flip-book is a stack of drawings, one per moment.</p><p>A CA is the same: each timestep, the whole grid is one <b>system configuration</b>. Run it and you get a sequence of configurations. For a 1D automaton you can stack them as rows, the first at the top, and the whole history becomes one picture.</p>`,
        v: (() => {
          let r = Array(15).fill(0);
          r[7] = 1;
          const rows = [r];
          for (let t = 1; t < 6; t++) rows.push((r = ecaNext(r, 90)));
          return gridSvg(rows, {
            cs: 20,
            label:
              "Six configurations of a one-line automaton stacked as rows, top row first, growing from one active cell.",
          });
        })(),
      },
      {
        t: "Eight patterns, 256 rules",
        b: `<p>Stephen <b>Wolfram</b> studied the simplest family: the <b>elementary CA</b>. They are <b>1D</b>, <b>binary</b>, and each cell looks only at <b>itself and its two nearest neighbours</b>.</p><p>Three cells, each on or off, gives <b>8 possible patterns</b>. A rule says, for each pattern, whether the middle cell is on or off next. Eight yes-or-no choices give <b>256 rules</b>. Tap the patterns in the demo to build your own.</p><details class="math-more"><summary>Show the maths</summary><p>Patterns: $2 \\times 2 \\times 2 = 2^3 = 8$. Each pattern maps to 0 or 1, so the number of rules is $2^8 = 256$. Reading the eight outputs as a binary number, from pattern 111 down to 000, gives the rule's name: outputs 01011010 make rule 90.</p></details>`,
        v: (b, life) => ecaDemo(b, life, { title: "Build a rule" }),
        c: C(
          "Why are there exactly 256 elementary CA? | 8 neighbour patterns, each can map to on or off | 256 cells sit in every row of the automaton | Wolfram tested 256 rules and stopped there | Each of the 8 patterns independently gives on or off: 2 to the power 8 is 256.",
        ),
      },
    ],
    guide: [
      "Pick <b>Rule 90</b>, then <b>Rule 30</b>, <b>Rule 110</b> and <b>Rule 4</b>, and compare the pictures.",
      "Tap one of the eight patterns to flip its output and watch the rule number change.",
      "Answer the question after the demo.",
    ],
  };
})();
