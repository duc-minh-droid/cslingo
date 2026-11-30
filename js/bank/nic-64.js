/* Revision bank, Nature-Inspired Lecture 20 (part 1): 20.1 cells and states, 20.2 neighbourhoods and topology, 20.3 transition rules and elementary CA. */
(function () {
  const B = NIC.bank;
  const M = (q, o, a, why, x = {}) => ({ type: "mcq", q, o, a, why, ...x });
  const TF = (q, yes, why) => ({ type: "mcq", q: `True or false? ${q}`, o: ["True", "False"], a: yes ? 0 : 1, why });

  B.add("l20-cells", [
    M(
      "When were cellular automata first devised?",
      ["The late 1940s", "The early 1990s", "The 1800s"],
      0,
      "Stan Ulam and John von Neumann devised them in the late 1940s.",
    ),
    M(
      "What were cellular automata originally meant to represent?",
      [
        "A stylised universe with rules acting over all of it",
        "A single neuron firing inside a living brain",
        "A list of instructions for one processor",
      ],
      0,
      "They were intended as a stylised universe where rules, such as thermodynamics, act over the entire universe.",
    ),
    TF(
      "In artificial life, CA show that complex global behaviour can emerge from local interactions with simple rules.",
      true,
      "That convergence of simple local rules into complex global behaviour is the A-life lesson of CA.",
    ),
    TF(
      "Each cell in a cellular automaton can take any real number as its state.",
      false,
      "Cells take one of a small, finite number of states, normally binary: active or inactive.",
    ),
    {
      type: "multi",
      q: "Which fields does the lecture say CA have been used to simulate?",
      o: ["Chemistry", "Physics", "Biology", "Tax law"],
      a: [0, 1, 2],
      why: "CA have been used to simulate systems from chemistry, physics and biology.",
    },
    M(
      "What is the basic structure of a cellular automaton?",
      [
        "A grid of cells, each in one of a few states",
        "A layered network of weighted neurons",
        "A population of candidate solutions",
      ],
      0,
      "An automaton consists of a grid of cells, each in a small number of states.",
    ),
  ]);

  B.add("l20-hood", [
    M(
      "How many cells are in the von Neumann neighbourhood?",
      ["4", "8", "9"],
      0,
      "von Neumann: the four cells up, down, left and right.",
    ),
    M(
      "How many cells are in the Moore neighbourhood?",
      ["8", "4", "6"],
      0,
      "Moore: all eight surrounding cells, diagonals included.",
    ),
    M(
      "What does a cell's neighbourhood decide?",
      ["Which cells it interacts with", "How many states it can have", "How many timesteps the CA runs for"],
      0,
      "Neighbourhoods determine the extent of interaction between cells in the grid.",
    ),
    TF(
      "A cellular automaton must be two-dimensional.",
      false,
      "It can be 1D (a line), 2D or 3D and beyond; in theory there is no limit to the dimensionality.",
    ),
    M(
      "What does 'toroidal' mean for a CA grid?",
      [
        "Cells wrap around to the other side",
        "Cells on the edge are always inactive",
        "The grid grows a new row each step",
      ],
      0,
      "A toroidal automaton wraps around, like a doughnut, so edge cells have a full set of neighbours.",
    ),
    {
      type: "match",
      q: "Match each neighbourhood or topology to its description.",
      pairs: [
        ["von Neumann", "Up, down, left and right only"],
        ["Moore", "All eight surrounding cells"],
        ["Toroidal", "Edges wrap around to the other side"],
      ],
      why: "Two neighbourhoods and one topology from the lecture.",
    },
  ]);

  B.add("l20-rules", [
    M(
      "How is each cell's next state decided?",
      [
        "By the transition rules, from its own and its neighbours' states",
        "By a fresh random draw, independent of all its neighbours",
        "By the state of the cell furthest away",
      ],
      0,
      "State transition rules give a cell's next state from that cell's state and its neighbours' states.",
    ),
    TF(
      "In a CA, all cells are updated in parallel at each timestep.",
      true,
      "Every cell has its rules applied before the automaton is updated.",
    ),
    M(
      "What is a 'system configuration' in a CA?",
      [
        "The state of the whole grid at one timestep",
        "The list of rules the CA follows",
        "The number of neighbours each cell has",
      ],
      0,
      "Each timestep, the automaton can be seen as a system configuration for that timestep.",
    ),
    M(
      "Wolfram's elementary CA look at three binary cells. How many different neighbour patterns are there?",
      ["8", "3", "6"],
      0,
      "Each of the three cells is on or off: 2 × 2 × 2 = 8 patterns.",
    ),
    {
      type: "multi",
      q: "Which statements describe Wolfram's elementary CA?",
      o: [
        "They are one-dimensional",
        "Each cell is binary",
        "Rules depend only on the nearest neighbours",
        "There are 256 of them",
        "They use the Moore neighbourhood",
      ],
      a: [0, 1, 2, 3],
      why: "Elementary CA are 1D, binary and use nearest neighbours, giving 256 rules. The Moore neighbourhood is a 2D idea.",
    },
    TF("A CA changes state continuously, with no separate timesteps.", false, "A CA changes in discrete timesteps."),
  ]);
})();
