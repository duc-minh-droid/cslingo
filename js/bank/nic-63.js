/* Revision bank, Nature-Inspired Lecture 19 (part 2): 19.4 the learning algorithm and its parameters, 19.5 unfolding, initialisation and applications. */
(function () {
  const B = NIC.bank;
  const M = (q, o, a, why, x = {}) => ({ type: "mcq", q, o, a, why, ...x });
  const TF = (q, yes, why) => ({ type: "mcq", q: `True or false? ${q}`, o: ["True", "False"], a: yes ? 0 : 1, why });

  B.add("l19-learn", [
    {
      type: "order",
      q: "Put the SOM learning algorithm in order.",
      items: [
        "Set small random weights and a large neighbourhood",
        "Sample a random input from the data",
        "Compute every node's distance to the input",
        "Pick the closest node as the BMU",
        "Move the BMU and its neighbours towards the input",
      ],
      why: "Initialise, sample, measure distances, find the BMU, update the neighbourhood; then repeat until the map converges.",
    },
    M(
      "In the update w(t+1) = w(t) + η(t)(x(t) − w(t)), which way does a node's weight move?",
      ["Towards the input", "Away from the input", "Towards the map's centre"],
      0,
      "The term (x − w) points from the weight to the input, so the node moves a fraction η of the way towards it.",
    ),
    TF(
      "The learning rate η stays fixed for the whole of SOM training.",
      false,
      "η decreases over time: large changes early on, smaller ones later.",
    ),
    TF(
      "The neighbourhood size starts large and shrinks during training.",
      true,
      "A large neighbourhood shapes the map roughly at first; a small one fine-tunes it later.",
    ),
    M(
      "What would happen if only the BMU were ever updated, never its neighbours?",
      [
        "Nodes would learn, but the grid would not become an ordered map",
        "Training would give the same ordered map, only more slowly",
        "Every node would end up with the same weights",
      ],
      0,
      "Co-operation is what makes neighbouring nodes similar. Without it, winners learn but the map has no order.",
    ),
    M(
      "Why does the SOM make large changes early and small ones late?",
      [
        "To sort the map roughly first, then fine-tune it",
        "Because the inputs get smaller over time",
        "To make each node win the same number of times",
      ],
      0,
      "A big learning rate and neighbourhood arrange the map; shrinking them lets it settle without being shaken up.",
    ),
  ]);

  B.add("l19-unfold", [
    M(
      "A 100-node SOM is trained on points spread evenly over a square. What happens to the map over training?",
      [
        "It unfolds and spreads out to cover the square",
        "It collapses to one point in the middle",
        "It stays exactly where it started",
      ],
      0,
      "Repeated competition and co-operation adapt the map's topology to the input distribution; the lecture shows it unfolding over 10 to 160 steps.",
    ),
    {
      type: "multi",
      q: "Which of these does the lecture list as better ways to initialise a SOM?",
      o: [
        "Random initialisation aware of the data range",
        "Principal component initialisation",
        "Sample-based initialisation",
        "Pre-training with k-means",
        "Setting every weight to exactly zero",
      ],
      a: [0, 1, 2, 3],
      why: "Those four are the lecture's better approaches. All-zero weights make every node identical, which is no help.",
    },
    TF(
      "A map that forms a knot is easy to untwist later in training.",
      false,
      "Knots are difficult to untwist, especially once the learning rate and neighbourhood have shrunk.",
    ),
    M(
      "Which setting makes a knot more likely?",
      [
        "A neighbourhood that collapses too quickly",
        "A neighbourhood that shrinks slowly",
        "Sampling inputs at random",
      ],
      0,
      "If the neighbourhood or learning rate collapses too fast, a twist cannot be pulled straight before the map freezes.",
    ),
    {
      type: "cat",
      q: "Sort each item into SOM applications from the lecture, or not from the lecture.",
      buckets: ["Listed application", "Not listed"],
      items: [
        ["Data visualisation", 0],
        ["Speech analysis", 0],
        ["Industrial and medical diagnostics", 0],
        ["Visualising many-objective solutions", 0],
        ["Encrypting passwords", 1],
      ],
      why: "The lecture lists visualisation, pattern recognition, speech analysis, diagnostics, data mining and many-objective visualisation.",
    },
    M(
      "In the many-objective example, how is the SOM's map coloured?",
      [
        "By the objective that each node's closest solutions optimise best",
        "By how many generations each of the solutions took to find",
        "By the order the solutions were found",
      ],
      0,
      "The SOM clusters the solutions; each node is coloured by the objective its closest solutions best optimise.",
    ),
  ]);
})();
