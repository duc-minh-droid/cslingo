/* Revision bank, Nature-Inspired Lecture 20 (part 2): 20.4 the Game of Life, CA properties and Wolfram's classes, 20.5 CA applications. */
(function () {
  const B = NIC.bank;
  const M = (q, o, a, why, x = {}) => ({ type: "mcq", q, o, a, why, ...x });
  const TF = (q, yes, why) => ({ type: "mcq", q: `True or false? ${q}`, o: ["True", "False"], a: yes ? 0 : 1, why });

  B.add("l20-life", [
    M(
      "In the Game of Life, when does an off cell turn on?",
      [
        "When exactly three neighbours are on",
        "When two or more neighbours are on",
        "When all eight neighbours are on",
      ],
      0,
      "Birth needs exactly three on neighbours; otherwise the cell stays off.",
    ),
    M(
      "In the Game of Life, an on cell has one on neighbour. What happens?",
      ["It turns off", "It stays on", "It turns on a neighbour"],
      0,
      "An on cell stays on only with two or three on neighbours.",
    ),
    {
      type: "cat",
      q: "Sort each Game of Life cell by its state next generation.",
      buckets: ["On", "Off"],
      items: [
        ["Off, 3 on neighbours", 0],
        ["On, 2 on neighbours", 0],
        ["On, 3 on neighbours", 0],
        ["Off, 2 on neighbours", 1],
        ["On, 4 on neighbours", 1],
        ["On, 0 on neighbours", 1],
      ],
      why: "Birth on exactly 3; survival on 2 or 3; every other case is off.",
    },
    {
      type: "match",
      q: "Match each property of CA to its meaning.",
      pairs: [
        ["Localism", "Updates use neighbourhood properties only"],
        ["Parallelism", "Every cell is updated at the same time"],
        ["Homogeneity", "The same rules apply across the automaton"],
      ],
      why: "The three important properties of CA from the lecture.",
    },
    {
      type: "order",
      q: "Put Wolfram's four classes of CA behaviour in order, class 1 first.",
      items: [
        "Evolution leads to a homogeneous state",
        "Separated simple stable or periodic structures",
        "A chaotic pattern",
        "Complex local structures, sometimes long-lived",
      ],
      why: "Class 1 homogeneous, class 2 simple stable or periodic, class 3 chaotic, class 4 complex local structures.",
    },
    TF(
      "You can always predict a CA's behaviour just by reading its rules.",
      false,
      "It is not possible to predict in advance what behaviour a CA will display; that is why Wolfram classified behaviour instead.",
    ),
  ]);

  B.add("l20-wild", [
    M(
      "In the Covid-19 CA, what kind of transition rule was used?",
      [
        "A probability built from several factors",
        "Birth with exactly three infected neighbours",
        "A fixed copy of the previous timestep",
      ],
      0,
      "The transition rule was based on a probability combining multiple factors.",
    ),
    M(
      "In a forest-fire CA, what does each cell represent?",
      ["A region of forest with a given tree density", "One single leaf on one tree somewhere in the forest", "The wind speed at one moment"],
      0,
      "Each cell is a region of the forest with a specified tree density; transition functions decide which trees catch fire.",
    ),
    M(
      "In the cave-level generator, when does a cell become rock?",
      ["When T is at least 5", "When T is exactly 3", "When T is less than 5"],
      0,
      "The rule is rock if T ≥ 5, floor otherwise, using the Moore neighbourhood.",
    ),
    M(
      "Which neighbourhood did the cave-level generator use?",
      ["Moore", "von Neumann", "One-dimensional nearest neighbours"],
      0,
      "Johnson, Yannakakis and Togelius used the Moore neighbourhood.",
    ),
    TF(
      "Forest-fire CA can use complex transition functions to account for environmental conditions.",
      true,
      "Complex transition functions let the model account for conditions such as the environment.",
    ),
    {
      type: "multi",
      q: "Which places were case studies for the Covid-19 CA in the lecture?",
      o: ["New York City", "Iowa", "London", "Tokyo"],
      a: [0, 1],
      why: "The case studies were based on New York City and Iowa.",
    },
  ]);
})();
