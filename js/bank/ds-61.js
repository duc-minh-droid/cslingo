/* js/bank/ds-61.js: Data Science lecture 17 revision questions, part 1: ds17-scale, ds17-train and ds17-flops. */
(function () {
  const B = NIC.bank;
  const { mc } = NIC.shared.ds17;

  B.add("ds17-scale", [
    mc(
      "Why does the lecture call scaling generative AI a system problem?",
      [
        "Data, models, hardware, electricity and demand all interact",
        "Only the model's size decides how far it can scale",
        "Scaling needs a new operating system on every server",
      ],
      "Scaling involves many interacting parts, so making one faster often exposes the next constraint.",
    ),
    {
      type: "match",
      q: "Match each kind of scale to its question.",
      pairs: [
        ["Capability", "Can it perform more useful tasks reliably?"],
        ["Training scale", "How much data and computation can build the model?"],
        ["Serving scale", "How many requests at acceptable speed, quality and cost?"],
      ],
      why: "The three meanings of scale from the lecture.",
    },
    {
      type: "order",
      q: "Put the path of one chat request in order.",
      items: [
        "The user sends a prompt",
        "The service queues and routes it",
        "The model generates a response",
        "The service returns the answer",
      ],
      why: "Prompt, service (prepare, queue, route), model generation, response back to the user.",
    },
    {
      type: "multi",
      q: "Which of these add to the delay a user sees? Select all that apply.",
      o: ["Network time", "Queueing", "Generation time", "Training time of the model", "The size of the training data"],
      a: [0, 1, 2],
      why: "Network time, queueing and generation all contribute. Training happened earlier and does not delay a request.",
    },
    mc(
      "A chatbot's team makes the model generate twice as fast. What should they expect?",
      [
        "Another part may now limit the service",
        "Every user's wait will exactly halve",
        "The model will need retraining first",
      ],
      "The useful question is which constraint appears next when one part becomes faster: queueing or the network may now dominate.",
    ),
    mc(
      "A translation app must handle ten times more users without slowing down. Which kind of scale is that?",
      ["Serving scale", "Training scale", "Capability"],
      "Answering more requests at acceptable speed, quality and cost is serving scale.",
    ),
  ]);

  B.add("ds17-train", [
    mc(
      "What is the difference between training and inference?",
      [
        "Training adjusts weights; inference uses the saved model",
        "Training answers users; inference adjusts the weights",
        "They are two names for the same process",
      ],
      "Training builds the model from many examples; inference uses the trained model on a new request.",
    ),
    mc(
      "Why does inference often dominate a popular service's computing over time?",
      [
        "It repeats every time the service is used",
        "Each inference is larger than a whole training run",
        "Inference must retrain the model on each request",
      ],
      "Training is large but occasional; inference happens on every single request.",
    ),
    {
      type: "cat",
      q: "Training or inference?",
      buckets: ["Training", "Inference"],
      items: [
        ["Adjusting weights on many examples", 0],
        ["A failed run that is thrown away", 0],
        ["Answering a user's new prompt", 1],
        ["Using the saved model on a request", 1],
      ],
      why: "Training adjusts the model (including failed runs); inference uses the saved model.",
    },
    {
      type: "multi",
      q: "What does the cost of training include? Select all that apply.",
      o: [
        "Hardware time",
        "Electricity",
        "Engineering work",
        "The data pipeline",
        "The users' phone bills",
        "Answering each user's question",
      ],
      a: [0, 1, 2, 3],
      why: "Hardware time, electricity, engineering and the data pipeline. Answering questions is inference, a serving cost.",
    },
    mc(
      "Why is the total effort of training more than one successful run?",
      [
        "Failed runs, tuning and evaluation also use compute",
        "The final run must always be repeated twice",
        "Inference is counted as part of training",
      ],
      "Repeated experiments, failed runs, tuning and evaluation all add to the total.",
    ),
    mc(
      "How long does training a large model typically take?",
      ["Many hours or days of compute", "A few milliseconds per model", "Exactly as long as one inference"],
      "Training consumes compute over many hours or days, and needs repeated experiments.",
    ),
  ]);

  B.add("ds17-flops", [
    mc(
      "How many FLOPs does one multiply-add count as?",
      ["Two", "One", "Six"],
      "A multiply and an add: two floating-point operations.",
    ),
    mc(
      "What do N and D stand for in C ≈ 6ND?",
      ["Parameters and training tokens", "Nodes and data centres", "Neurons and dimensions of the input"],
      "N is the parameter count and D the number of training tokens.",
    ),
    {
      type: "match",
      q: "Match each pass of training a dense layer to what it calculates.",
      pairs: [
        ["Forward (≈ 2ND)", "The layer's output"],
        ["Backward, first (≈ 2ND)", "The weight gradients"],
        ["Backward, second (≈ 2ND)", "The gradient for the previous layer"],
      ],
      why: "Three comparable matrix multiplications of about 2ND each: C ≈ 3 × 2ND = 6ND.",
    },
    mc(
      "Using C ≈ 6ND, about how much work is training N = 70 billion parameters on D = 1.4 trillion tokens?",
      ["5.88 × 10²³ FLOPs", "9.8 × 10²² FLOPs", "1.96 × 10²³ FLOPs"],
      "6 × 7 × 10¹⁰ × 1.4 × 10¹² = 5.88 × 10²³. The others forget the 6 (9.8 × 10²²) or use 2ND (1.96 × 10²³).",
    ),
    mc(
      "What turns the training work C into elapsed time?",
      ["The cluster's sustained throughput", "The number of users of the model", "The length of each prompt"],
      "Time ≈ C divided by the FLOPs per second the hardware actually sustains.",
    ),
    mc(
      "A team halves the number of training tokens D. What happens to C?",
      ["It halves", "It quarters", "It stays the same"],
      "C ≈ 6ND is proportional to D, so halving D halves the work.",
    ),
  ]);
})();
