/* l20-03: Lecture 20 lessons 20.4 and 20.5: Conway's Game of Life with the properties and Wolfram classes of CA (demo), and CA in the wild: epidemics, forest fires and cave levels (demo). Figures and demos come from l20-01.js (NIC.shared.nicL20). */
(function () {
  const N = NIC;
  const { takeaways, header } = N;
  const L = N.LESSONS,
    F = N.fig;
  const sh = NIC.shared.nicL20;
  const { C, pr, gridSvg, lifeNext, lifeDemo, caveDemo } = sh;

  const glider = () => {
    const g = Array.from({ length: 5 }, () => Array(5).fill(0));
    [
      [2, 0],
      [3, 1],
      [1, 2],
      [2, 2],
      [3, 2],
    ].forEach(([x, y]) => (g[y][x] = 1));
    return g;
  };

  // ---------- 20.4 Game of Life (demo) ----------
  N.register({
    id: "l20-life",
    lecture: 20,
    order: 4,
    num: "20.4",
    title: "The Game of Life",
    blurb:
      "Two rules, endless surprises: Conway's Game of Life, what all CA share, and Wolfram's four kinds of behaviour.",
    render(root, life) {
      root.appendChild(
        header(
          this,
          "Juniper's moss follows Conway's two rules on a grid that wraps around. Pick a starting pattern and step through the generations.",
        ),
      );
      lifeDemo(root, life);
      root.appendChild(
        pr(
          "l20-life-1",
          "Pick <b>Blinker</b> and press <b>Next generation</b> twice. What do you see? | It flips between a row and a column, then back | It grows a little bigger every generation | It dies out completely after one step | Three in a row flip to three in a column and back: a simple periodic pattern.",
        ),
      );
      root.appendChild(
        takeaways(
          [
            "Birth: an off cell with <b>exactly 3</b> on neighbours turns on. Survival: an on cell with <b>2 or 3</b> stays on; otherwise it turns off.",
            "All CA share <b>localism</b>, <b>parallelism</b> and <b>homogeneity</b>.",
            "Behaviour can't be predicted from the rules in advance. Wolfram's four classes: <b>homogeneous</b>, <b>simple stable or periodic</b>, <b>chaotic</b>, <b>complex local structures</b>.",
          ],
          "Two simple rules, four kinds of world.",
        ),
      );
    },
  });

  L["l20-life"] = {
    sum: "Conway's Game of Life: an off cell with exactly three on neighbours turns on; an on cell with two or three on neighbours stays on, otherwise it turns off. Even such simple rules give unexpected results. CA share localism, parallelism and homogeneity. Their behaviour cannot be predicted in advance; Wolfram classified it into four classes: homogeneous, separated simple stable or periodic structures, chaotic, and complex local structures, sometimes long-lived.",
    steps: [
      {
        t: "Two rules for moss",
        b: `<p>Juniper's moss needs company, but not too much. Conway's <b>Game of Life</b>, probably the best-known CA, says exactly how, using the 8 Moore neighbours.</p><p><b>Rule 1, birth:</b> a cell that is <b>off</b> turns <b>on</b> if <b>exactly three</b> neighbours are on. Otherwise it stays off. <b>Rule 2, survival:</b> a cell that is <b>on</b> stays on with <b>two or three</b> on neighbours. Otherwise it turns off, lonely or overcrowded.</p>`,
        v: F.compare(
          { title: "Off cell", c: "blue", body: "Exactly 3 neighbours on: turns on. Any other count: stays off." },
          { title: "On cell", c: "violet", body: "2 or 3 neighbours on: stays on. Fewer or more: turns off." },
        ),
        c: C(
          "An on cell has four on neighbours. What happens next generation? | It turns off, overcrowded | It stays on, it has plenty of company | It splits into two new cells | An on cell survives only with 2 or 3 on neighbours; with 4 it turns off.",
        ),
      },
      {
        t: "Simple rules, surprising results",
        b: `<p>Even rules this simple give <b>unexpected results</b>. A <b>glider</b>, five cells in a little hook, rebuilds itself every four generations one square further along, and walks across the grid forever.</p><p>Nobody wrote "walk diagonally" into the rules. The walking is <b>emergent</b>. Try the demo, then try <b>Random</b> and see what grows.</p>`,
        v: (b, life) => lifeDemo(b, life, { title: "Run the Game of Life" }),
      },
      {
        t: "Local, parallel, the same everywhere",
        b: `<p>Every CA shares three properties. <b>Localism</b>: states are updated from <b>neighbourhood</b> properties only. <b>Parallelism</b>: <b>every cell</b> is updated at the same time. <b>Homogeneity</b>: the <b>same set of rules</b> applies across the whole automaton.</p><p>Like a school of fish: each fish watches its neighbours, all fish move together, and every fish follows the same instincts.</p>`,
        v: F.cells(
          [
            { v: "Localism", c: "blue", sub: "neighbours only" },
            { v: "Parallelism", c: "amber", sub: "all at once" },
            { v: "Homogeneity", c: "teal", sub: "same rules everywhere" },
          ],
          { size: 110, says: "Three properties of every CA: localism, parallelism and homogeneity." },
        ),
        c: C(
          "Juniper gives the cells near the edge of the map a different rule from the rest. Which property does that break? | Homogeneity | Localism | Parallelism | Homogeneity means one set of rules applies across the whole automaton.",
        ),
      },
      {
        t: "Four kinds of behaviour",
        b: `<p>You <b>can't predict in advance</b> what a CA will do just by reading its rules. So <b>Wolfram</b> sorted CA by what they end up doing:</p><p><b>Class 1</b>: everything settles into one <b>homogeneous</b> state. <b>Class 2</b>: separate, simple <b>stable or periodic</b> structures. <b>Class 3</b>: a <b>chaotic</b> pattern. <b>Class 4</b>: <b>complex local structures</b>, sometimes long-lived. The Game of Life, with its gliders, is a class 4 favourite.</p>`,
        v: gridSvg(
          (() => {
            let g = glider().map((r) => r.concat([0, 0]));
            g = g.concat([Array(7).fill(0), Array(7).fill(0)]);
            for (let i = 0; i < 4; i++) g = lifeNext(g);
            return g;
          })(),
          {
            cs: 26,
            label: "A glider after four generations: the same five-cell hook, moved one square down and right.",
          },
        ),
      },
    ],
    guide: [
      "Start with <b>Glider</b> and press <b>Next generation</b> four times: same shape, one square on.",
      "Try <b>Blinker</b> and <b>Block</b>, then <b>Random</b> with <b>10 generations</b>.",
      "Answer the question after the demo.",
    ],
  };

  // ---------- 20.5 CA in the wild (demo) ----------
  N.register({
    id: "l20-wild",
    lecture: 20,
    order: 5,
    num: "20.5",
    title: "Caves, fires and epidemics",
    blurb: "CA at work: natural patterns, an epidemic model, spreading forest fires and Juniper's cave levels.",
    render(root, life) {
      root.appendChild(
        header(
          this,
          "Juniper's cave generator. Start from random rock, then apply one CA rule to every cell at once: <b>rock if T ≥ 5</b>, floor otherwise.",
        ),
      );
      caveDemo(root, life);
      root.appendChild(
        pr(
          "l20-wild-1",
          "Press <b>Apply 4 times</b> on a fresh map. What happens to the scattered rock? | It clumps into smooth walls and open caves | It spreads until the whole map is rock | It stays just as speckled as before | Each cell copies the majority of its 3 by 3 block, so lonely specks vanish and clumps grow into walls.",
        ),
      );
      root.appendChild(
        takeaways(
          [
            "CA model <b>patterns in nature</b> and real processes.",
            "<b>Covid-19</b>: cell states for infection and situation, with a <b>probabilistic</b> transition rule. <b>Forest fires</b>: cells hold tree density; rules decide which trees catch next.",
            "<b>Game levels</b>: a grid, the Moore neighbourhood and one rule, <b>rock if T ≥ 5</b>, carve caves in real time.",
          ],
          "One local rule, everywhere, makes worlds.",
        ),
      );
    },
  });

  L["l20-wild"] = {
    sum: "CA are used to model patterns in nature and real systems. A Covid-19 CA had states for infection (confirmed, unconfirmed, asymptomatic) and situation (self-isolating, hospitalised…) with a probabilistic transition rule, tested on New York City and Iowa. Forest-fire CA give each cell a tree density and use transition functions, which can account for environmental conditions, to decide which trees catch fire. Johnson, Yannakakis and Togelius generated infinite cave levels with a grid, the Moore neighbourhood and the rule: rock if T ≥ 5, floor otherwise.",
    steps: [
      {
        t: "Patterns and plagues",
        b: `<p>Some patterns in nature look just like CA output: each spot of colour is laid down by cells reacting to their neighbours.</p><p>CA also model processes. One study modelled <b>Covid-19</b> with cells whose states covered <b>infection</b> (confirmed, unconfirmed, asymptomatic), <b>situation</b> (self-isolating, hospitalised…) and outcome. The transition rule was a <b>probability</b> built from several factors, and it was tested on <b>New York City</b> and <b>Iowa</b>.</p>`,
        v: F.flow([
          { t: "Cell state", s: "infection + situation" },
          { t: "Probabilistic rule", s: "many factors", c: "amber" },
          { t: "Next state", c: "teal" },
        ]),
        c: C(
          "How did the Covid-19 CA's rule differ from the Game of Life's? | It turned on with a probability, not a fixed count | It ignored each cell's neighbours completely | It updated one cell per timestep | Its transition rule used a probability based on several factors, while Life's rules are fixed counts.",
        ),
      },
      {
        t: "A forest on fire",
        b: `<p>Each cell is a <b>patch of forest</b> with a given <b>tree density</b>. The transition functions decide which trees <b>catch fire</b> in the next timestep, based on burning neighbours.</p><p>Real models use <b>complex transition functions</b> that account for <b>environmental conditions</b> such as wind or dryness. Fire in Moss Caves could spread the same way, patch by patch.</p>`,
        v: gridSvg(
          [
            [0, 0, 1, 1, 0, 0, 0],
            [0, 1, 1, 1, 1, 0, 0],
            [0, 0, 1, 1, 1, 1, 0],
            [0, 0, 0, 1, 1, 0, 0],
          ],
          {
            cs: 34,
            on: "rose",
            label: "A forest grid where a patch of burning cells, in red, has spread outwards from the middle.",
          },
        ),
      },
      {
        t: "Carve a cave",
        b: `<p>Now Juniper's caves. Johnson, Yannakakis and Togelius generated <b>infinite cave levels in real time</b>. The level is a <b>grid</b>, it uses the <b>Moore neighbourhood</b>, and the rule is: <b>rock if T ≥ 5</b>, <b>floor</b> otherwise.</p><p>Here T counts the rock in a cell's 3 by 3 block, itself included. Start from random rock and apply the rule a few times: specks vanish and caves open up.</p><details class="math-more"><summary>Show the maths</summary><p>In this demo, for cell $c$ with Moore neighbourhood $M(c)$, $T(c) = [c \\text{ is rock}] + \\sum_{n \\in M(c)} [n \\text{ is rock}]$, and the next state is rock when $T(c) \\ge 5$, which is a majority of the 9 cells. (Cells outside the map count as rock here, a choice for the demo.)</p></details>`,
        v: (b, life) => caveDemo(b, life, { title: "Juniper's cave generator" }),
        c: C(
          "Why does the cave rule turn speckled noise into smooth walls? | Each cell follows the majority of its block | It deletes rock at random every step | It copies the cave from a stored level | Rock if T is at least 5 out of 9 is a majority vote, so isolated specks lose and clumps win.",
        ),
      },
    ],
    guide: [
      "Press <b>Apply the rule once</b> a few times and watch the specks vanish.",
      "Move <b>Rock to start</b> and press <b>New random map</b> to compare.",
      "Answer the question after the demo.",
    ],
  };
})();
