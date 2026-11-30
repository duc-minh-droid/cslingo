/* Nature-Inspired boss quiz for Lecture 19 (self-organising maps): a seed library, fresh scenarios, mixed formats, no calculation. */
(function () {
  const N = NIC;

  N.registerBoss({
    id: "l19-boss",
    lecture: 19,
    title: "Lecture 19 boss quiz",
    blurb:
      "Ten questions on self-organising maps for a seed library: unsupervised learning, the BMU, co-operation, knots and uses.",
    lede: "Fennel runs a village seed library. Each packet is described by six numbers: height, flower size, sweetness, scent, drought tolerance and days to harvest. There are no categories. Fennel wants a shelf grid where similar seeds sit side by side. Help train a self-organising map.",
    qs: [
      {
        type: "mcq",
        q: "Fennel's packets have six numbers each but no category labels. What kind of learning is this?",
        o: [
          "Unsupervised: inputs only, find regularities",
          "Supervised: inputs with targets, fit a function",
          "Reinforcement: rewards after each action",
          "Supervised, because the numbers act as targets",
        ],
        a: 0,
        why: "There are inputs but no targets, so the job is to find regularities in the inputs: unsupervised learning, which is what a SOM does.",
      },
      {
        type: "mcq",
        q: "How many input nodes does Fennel's SOM need?",
        o: ["Six, one per feature", "Two, one per map dimension", "One per seed packet", "One per shelf on the grid"],
        a: 0,
        why: "A SOM has as many input nodes as features in the data. Each input then connects to every map node.",
      },
      {
        type: "order",
        q: "Put one round of SOM training in order.",
        items: [
          "Pick a random seed packet from the data",
          "Work out every map node's distance to it",
          "Choose the closest node as the best matching unit",
          "Move that node and its neighbours towards the packet",
        ],
        why: "Sample an input, compute distances, find the BMU, then update the BMU's neighbourhood. Repeat until the map converges.",
      },
      {
        type: "mcq",
        q: "A packet of tall, scented sunflowers arrives. Which map node becomes its best matching unit?",
        o: [
          "The node whose weights are nearest the packet's six numbers",
          "The node that has won the fewest packets in training so far",
          "The node in the centre of the shelf grid",
          "A node picked at random each time",
        ],
        a: 0,
        why: "Competition: the BMU is the node with the smallest Euclidean distance between its weight vector and the input.",
      },
      {
        type: "match",
        q: "Match each part of SOM learning to what it does on Fennel's shelf.",
        pairs: [
          ["Competition", "Every shelf node bids to be nearest the packet"],
          ["Co-operation", "The winner's neighbouring shelves move too"],
          ["Shrinking learning rate", "Big moves early, small nudges later"],
          ["Shrinking neighbourhood", "Late packets only polish a small patch"],
        ],
        why: "Competition finds the BMU; co-operation updates its neighbourhood; the learning rate and neighbourhood both decrease over time.",
      },
      {
        type: "mcq",
        q: "Fennel's helper turns off co-operation, so only the winning node moves. What does the trained shelf look like?",
        o: [
          "A few tuned shelves, with neighbours that are unrelated",
          "A smooth shelf where neighbours are still similar",
          "Every shelf ends up holding the same weights",
          "The same map as before, only trained faster",
        ],
        a: 0,
        why: "Without co-operation nothing pulls neighbours together, so the grid does not become an ordered map; many nodes never move at all.",
      },
      {
        type: "multi",
        q: "Fennel's map came out with a knot. Which choices could have caused it?",
        o: [
          "A badly twisted initialisation",
          "A neighbourhood that collapsed too quickly",
          "A learning rate that collapsed too quickly",
          "Using one input node per feature",
          "Picking training packets at random",
        ],
        a: [0, 1, 2],
        why: "Bad initialisation causes knots, and a learning rate or neighbourhood radius that collapses too fast makes them worse. One input per feature and random sampling are the normal method.",
      },
      {
        type: "cat",
        q: "Sort each way of starting the map: does the lecture recommend it, or is it the risky start?",
        buckets: ["Better initialisation", "Risky start"],
        items: [
          ["Random, but within the range of the data", 0],
          ["Principal component initialisation", 0],
          ["Copy real packets into the nodes", 0],
          ["Pre-train with k-means", 0],
          ["Twisted weights with a fast-shrinking neighbourhood", 1],
        ],
        why: "The lecture lists data-range-aware random, principal component, sample-based and k-means pre-training as better initialisations. A twisted start with a collapsing neighbourhood ties knots.",
      },
      {
        type: "bug",
        q: "This pseudocode should update the weights after the BMU is found. Click the faulty line.",
        code: [
          "bmu = node with the smallest distance to x",
          "for each node j in the neighbourhood of bmu:",
          "    for each feature i:",
          "        w[i][j] = w[i][j] + eta * (w[i][j] - x[i])",
          "eta = eta * 0.99      # shrink the learning rate",
        ],
        a: 3,
        why: "The update must move weights towards the input: w + η(x − w). As written, (w − x) pushes each node away from the input.",
      },
      {
        type: "mcq",
        q: "Fennel later helps a team compare hundreds of designs scored on five objectives. How can a SOM help them?",
        o: [
          "Cluster the designs on a 2D map coloured by best objective",
          "Pick one design that is best on all five objectives",
          "Train a network to predict each design's five scores",
          "Replace the five objectives with their average",
        ],
        a: 0,
        why: "The lecture's example clusters many-objective solutions with a SOM and colours each map node by the objective its closest solutions optimise best.",
      },
    ],
  });
})();
