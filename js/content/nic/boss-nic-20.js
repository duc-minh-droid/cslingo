/* Nature-Inspired boss quiz for Lecture 20 (artificial life and cellular automata): a coral-reef simulator, fresh scenarios, mixed formats, no calculation. */
(function () {
  const N = NIC;

  N.registerBoss({
    id: "l20-boss",
    lecture: 20,
    title: "Lecture 20 boss quiz",
    blurb:
      "Ten questions on cellular automata for a coral-reef simulator: cells, neighbourhoods, rules, Life, classes and uses.",
    lede: "Marlo is building a coral-reef simulator for an aquarium. The reef floor is a grid of squares, each one coral or bare sand, and every tick each square looks at the squares around it. Help Marlo get the cellular automaton right.",
    qs: [
      {
        type: "mcq",
        q: "Who first devised cellular automata, in the late 1940s?",
        o: [
          "Stan Ulam and John von Neumann",
          "John Conway and Stephen Wolfram",
          "McCulloch and Pitts",
          "Craig Reynolds and Marco Dorigo",
        ],
        a: 0,
        why: "Ulam and von Neumann devised CA in the late 1940s as a stylised universe with rules acting everywhere.",
      },
      {
        type: "mcq",
        q: "Marlo's coral square should be affected by the 8 squares around it, diagonals included. Which neighbourhood is that?",
        o: ["Moore", "von Neumann", "Toroidal", "Elementary"],
        a: 0,
        why: "Moore is all 8 surrounding cells; von Neumann is only the 4 up, down, left and right. Toroidal describes the grid's wrapping, not a neighbourhood.",
      },
      {
        type: "mcq",
        q: "Coral at the right edge of Marlo's grid should count squares at the left edge as neighbours. What is this kind of grid called?",
        o: ["Toroidal", "Homogeneous", "Elementary", "Three-dimensional"],
        a: 0,
        why: "A toroidal automaton wraps around, so the edges join up like a doughnut.",
      },
      {
        type: "bug",
        q: "Marlo's update loop should apply the rules to every square in parallel. Click the faulty line.",
        code: [
          "for each tick:",
          "    for each square s:",
          "        n = number of coral neighbours of s in grid",
          "        grid[s] = rule(grid[s], n)",
          "    show grid",
        ],
        a: 3,
        why: "Writing straight back into grid means later squares see some new states and some old ones. Parallel update writes into a new grid and swaps it in after every square has been worked out.",
      },
      {
        type: "match",
        q: "Match each property of CA to what it means for the reef.",
        pairs: [
          ["Localism", "A square only reacts to nearby squares"],
          ["Parallelism", "Every square updates on the same tick"],
          ["Homogeneity", "Every square follows the same rules"],
        ],
        why: "These are the three important properties of CA from the lecture.",
      },
      {
        type: "cat",
        q: "Marlo tries Conway's Game of Life rules on the reef. Sort each square by what it does next tick.",
        buckets: ["Coral next tick", "Sand next tick"],
        items: [
          ["Sand with exactly 3 coral neighbours", 0],
          ["Coral with 2 coral neighbours", 0],
          ["Coral with 3 coral neighbours", 0],
          ["Sand with 2 coral neighbours", 1],
          ["Coral with 1 coral neighbour", 1],
          ["Coral with 5 coral neighbours", 1],
        ],
        why: "Birth needs exactly 3 neighbours; survival needs 2 or 3. Anything else ends up off.",
      },
      {
        type: "mcq",
        q: "Marlo wants to test a simple one-row reef where each square looks only at itself and its two neighbours. How many different rules of that kind exist?",
        o: ["256", "8", "3", "512"],
        a: 0,
        why: "Three binary cells give 8 patterns; each maps to on or off, so there are 2⁸ = 256 elementary CA.",
      },
      {
        type: "match",
        q: "Marlo runs four rule sets. Match what each reef does to Wolfram's class.",
        pairs: [
          ["The whole reef turns to sand and stays that way", "Class 1: homogeneous"],
          ["A few separate clumps that never change or just blink", "Class 2: simple stable or periodic"],
          ["A random-looking mess that never settles", "Class 3: chaotic"],
          ["Long-lived structures that move and interact", "Class 4: complex local structures"],
        ],
        why: "Wolfram's four classes: homogeneous, separated simple stable or periodic structures, chaotic, and complex local structures.",
      },
      {
        type: "mcq",
        q: "Before running a new rule, Marlo asks: 'Can we tell what the reef will do just by reading the rule?' What does the lecture say?",
        o: [
          "No: it can't be predicted in advance, you have to run it",
          "Yes: simple rules always give simple behaviour",
          "Yes: Wolfram's classes follow from the rule's number",
          "No: CA behaviour is random every time it runs",
        ],
        a: 0,
        why: "It is not possible to predict a CA's behaviour from its rules in advance; Wolfram's classes describe behaviour after it is observed. Most CA are deterministic, not random.",
      },
      {
        type: "multi",
        q: "Which of these does the lecture give as uses of cellular automata?",
        o: [
          "Modelling the spread of Covid-19",
          "Modelling forest fire spread",
          "Generating cave levels in games",
          "Modelling patterns in nature",
          "Training deep networks by backpropagation",
        ],
        a: [0, 1, 2, 3],
        why: "Epidemics, forest fires, procedural cave levels and natural patterns are all in the lecture. Backpropagation belongs to neural networks.",
      },
    ],
  });
})();
