/* Revision bank, Nature-Inspired Lecture 19 (part 1): 19.1 unsupervised learning and the SOM's aim, 19.2 assumptions and architecture, 19.3 competition and the BMU. */
(function () {
  const B = NIC.bank;
  const M = (q, o, a, why, x = {}) => ({ type: "mcq", q, o, a, why, ...x });
  const TF = (q, yes, why) => ({ type: "mcq", q: `True or false? ${q}`, o: ["True", "False"], a: yes ? 0 : 1, why });

  B.add("l19-unsup", [
    {
      type: "cat",
      q: "Sort each learning task into supervised or unsupervised.",
      buckets: ["Supervised", "Unsupervised"],
      items: [
        ["Emails marked spam or not, learn to mark new ones", 0],
        ["Photos with the animal's name, learn to name new ones", 0],
        ["Shoppers' baskets, find groups of similar shoppers", 1],
        ["Songs as numbers, lay them out so similar ones sit close", 1],
      ],
      why: "Supervised learning has inputs and targets; unsupervised learning has inputs only and looks for regularities.",
    },
    M(
      "What is the aim of a self-organising map?",
      [
        "Map high-dimensional points to a small grid, keeping neighbours together",
        "Predict a target value for each input from labelled examples",
        "Compress each input into a single binary number",
      ],
      0,
      "A SOM learns a mapping from a high-dimensional space to a low-dimensional discrete map that preserves topological properties.",
    ),
    TF(
      "A SOM is trained with backpropagation, like a multi-layer perceptron.",
      false,
      "SOMs are very different from MLPs: no activation functions, no linear combination of inputs and no backpropagation.",
    ),
    TF(
      "In a SOM, the map emerges from local competition and co-operation.",
      true,
      "That is what 'self-organised' means here: the order comes from local interactions, not from a teacher.",
    ),
    M(
      "Which two jobs does the lecture give as uses of the SOM's mapping?",
      ["Visualisation and discovering regularities", "Encrypting data and compressing large files", "Sorting and searching lists"],
      0,
      "SOMs are used for visualisation and regularity discovery in data.",
    ),
    M(
      "Why is the brain mentioned when SOMs are introduced?",
      [
        "It organises itself into areas such as language and vision",
        "It uses backpropagation to learn every new skill it needs",
        "It stores all memories in a single neuron",
      ],
      0,
      "Some brain organisation is self-organised, for example its functional areas for language and vision.",
    ),
  ]);

  B.add("l19-wiring", [
    M(
      "A data set has 12 features per item. How many input nodes does its SOM have?",
      ["12", "2", "One per item in the data set"],
      0,
      "There are as many input nodes as features in the data.",
    ),
    TF(
      "In a SOM, every input node is connected to every map node by a weighted edge.",
      true,
      "Full connection: each map node has one weight per input feature.",
    ),
    M(
      "What do a map node's weights amount to?",
      [
        "A point in the same space as the data",
        "A class label chosen by the trainer",
        "A threshold for an activation function",
      ],
      0,
      "With one weight per feature, a node's weight vector is a point in the input space, which is why it can be compared with inputs.",
    ),
    M(
      "In the lecture's country example, what did the SOM discover on its 2D map?",
      [
        "A rich-to-poor order with clusters of countries",
        "Each country's exact population in the year studied",
        "A list of countries sorted by name",
      ],
      0,
      "With 39 quality-of-life indicators for 200+ countries, the map showed a poverty order from left (rich) to right (poor) and clusters.",
    ),
    {
      type: "multi",
      q: "Which working assumptions does a SOM make about its data?",
      o: [
        "Items in the same cluster share common features",
        "It can find those features across many data points",
        "It can order the data on a low-dimensional structure",
        "Every item comes with its correct class",
      ],
      a: [0, 1, 2],
      why: "A SOM has no targets; it assumes shared features within clusters, that it can find them, and that it can order the data on a small map.",
    },
    TF(
      "The country map in the lecture used 39 indicators about quality of life for each country.",
      true,
      "Each country was a 39-dimensional point, mapped onto a discrete 2D grid.",
    ),
  ]);

  B.add("l19-winner", [
    M(
      "Which node wins the competition for an input?",
      [
        "The one whose weights are closest to the input",
        "The one that has won least often so far",
        "The one at the centre of the map",
      ],
      0,
      "The winner, the best matching unit, has the smallest Euclidean distance between its weights and the input.",
    ),
    M(
      "What does BMU stand for?",
      ["Best matching unit", "Basic map update", "Binary memory unit"],
      0,
      "The best matching unit is the map node closest to the current input.",
    ),
    {
      type: "order",
      q: "Put the three parts of SOM learning in order.",
      items: ["Input a data point", "Find the best matching unit", "Update the weights in the BMU's neighbourhood"],
      why: "Input, find the BMU (competition), then update its neighbourhood (co-operation).",
    },
    TF(
      "A SOM measures closeness with the Euclidean distance between an input and a node's weights.",
      true,
      "δ(x, w) is the square root of the sum of squared differences, feature by feature.",
    ),
    M(
      "Which part of SOM learning is 'competition'?",
      ["Nodes vie to be nearest the input", "Neighbours of the winner move too", "The learning rate shrinks over time"],
      0,
      "Competition picks the BMU. Moving the neighbours is co-operation; shrinking rates are part of the schedule.",
    ),
    TF(
      "In a SOM, each input pattern is made to correspond to exactly one node of the output map.",
      true,
      "The competitive process sends each input to its winning node, so the SOM acts as a function from inputs to map nodes.",
    ),
  ]);
})();
