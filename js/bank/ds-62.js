/* js/bank/ds-62.js: Data Science lecture 17 revision questions, part 2: ds17-data, ds17-serve and ds17-green. */
(function () {
  const B = NIC.bank;
  const { mc } = NIC.shared.ds17;

  B.add("ds17-data", [
    {
      type: "multi",
      q: "Which work does collecting more training data create? Select all that apply.",
      o: ["Storage", "Cleaning", "Deduplication", "Access control", "Fewer permissions to check"],
      a: [0, 1, 2, 3],
      why: "More data means storage, cleaning, deduplication and access control, and more provenance to check, not less.",
    },
    mc(
      "According to the lecture, what matters as much as the volume of training data?",
      ["Its provenance and permissions", "The file format it is stored in", "The speed of the disks holding it"],
      "Where data came from and whether you may use it matter as much as how much of it there is.",
    ),
    mc(
      "What does curation do to a training set?",
      [
        "Removes unsuitable material and improves the balance",
        "Adds as many copies of good examples as possible",
        "Converts all the examples into images",
      ],
      "Curation removes repeated, incorrect or poorly labelled material and balances useful examples.",
    ),
    mc(
      "Why can repeated or poorly labelled examples be harmful?",
      [
        "They waste training effort or distort behaviour",
        "They make the finished model far too small to run",
        "They stop the trained model from ever being saved",
      ],
      "Bad examples waste compute and can push the model's behaviour in the wrong direction.",
    ),
    {
      type: "cat",
      q: "What usually grows with a larger model?",
      buckets: ["Grows", "Not guaranteed"],
      items: [
        ["Memory to hold the parameters", 0],
        ["Computation to run it", 0],
        ["Better answers on every task", 1],
        ["Being the right choice for the job", 1],
      ],
      why: "Size needs more memory and computation; any gain in capability depends on data, training and design.",
    },
    mc(
      "When is a bigger model the wrong system choice?",
      [
        "When it is too costly or slow for its task",
        "When it has been trained on curated data",
        "When it answers short questions correctly",
      ],
      "A model too costly or slow for its task may be the wrong choice, however capable.",
    ),
  ]);

  B.add("ds17-serve", [
    {
      type: "cat",
      q: "What does each feature of a request mainly increase?",
      buckets: ["Input processing", "Generation steps"],
      items: [
        ["A long pasted document", 0],
        ["A huge prompt with many examples", 0],
        ["A request for a long essay", 1],
        ["A request for a detailed summary", 1],
      ],
      why: "Longer prompts need more input processing; longer responses need more generation steps.",
    },
    {
      type: "multi",
      q: "What does an AI service physically depend on? Select all that apply.",
      o: [
        "Servers and accelerators",
        "Memory and storage",
        "Networking",
        "Power distribution and cooling",
        "The users' keyboards",
      ],
      a: [0, 1, 2, 3],
      why: "Servers, accelerators, memory, storage and networking, in a data centre with electrical distribution and cooling.",
    },
    mc(
      "When does adding more machines stop helping?",
      [
        "When communication and scheduling overhead grow too large",
        "As soon as more than one machine is used",
        "When the model is smaller than one machine's memory",
      ],
      "Distributed work must coordinate and exchange data; adding machines helps only while that overhead stays manageable.",
    ),
    mc(
      "Stages can handle 150, 100 and 60 requests a second. How many requests a second does the service manage?",
      ["60", "100", "310"],
      "The slowest stage sets the pace: min(150, 100, 60) = 60.",
    ),
    mc(
      "A team installs faster accelerators but sees no speed-up. What is a likely reason?",
      [
        "Data arrives too slowly or memory is insufficient",
        "Faster accelerators always need a new model",
        "The accelerators were already the slowest stage",
      ],
      "Faster accelerators do not help if another stage, such as the data feed or memory, is the bottleneck.",
    ),
    {
      type: "multi",
      q: "What must the cost of serving balance? Select all that apply.",
      o: ["Latency", "Throughput", "Reliability", "Energy and financial cost", "The size of the training set"],
      a: [0, 1, 2, 3],
      why: "Latency, throughput and reliability are balanced against energy and financial cost, with capacity kept for peaks.",
    },
  ]);

  B.add("ds17-green", [
    mc(
      "Besides the computers themselves, what else in a data centre uses electricity?",
      ["Cooling and power delivery", "Only the users' devices", "Nothing: the computers use it all"],
      "Cooling and power-delivery systems also consume energy to support the equipment.",
    ),
    mc(
      "Why is energy use not the same as carbon emissions?",
      [
        "Emissions depend on how the electricity was produced",
        "Carbon is only emitted while models are trained",
        "Energy is measured per day and carbon per year",
      ],
      "The same electricity can come from wind or coal, so the same workload has different emissions by place and time.",
    ),
    {
      type: "multi",
      q: "What should a credible energy or carbon comparison state? Select all that apply.",
      o: ["The energy boundary", "The grid assumptions", "The time period", "The model's brand name"],
      a: [0, 1, 2],
      why: "State what was counted, which grid was assumed and when.",
    },
    mc(
      "Why does the same amount of water use matter more in some places than others?",
      [
        "The local water context differs",
        "Water evaporates faster in data centres",
        "Some places use no water to make electricity",
      ],
      "Identical water use can have different effects depending on local water availability.",
    ),
    {
      type: "order",
      q: "Build up a whole-system impact estimate in order.",
      items: [
        "Measure the impact per use",
        "Multiply by the number of uses",
        "Add training, idle capacity and hardware life cycle",
      ],
      why: "Impact per use × number of uses = use-stage impact; then account for training, idle capacity and the hardware life cycle.",
    },
    mc(
      "Why can an efficiency gain fail to reduce total energy use?",
      [
        "Lower cost can increase use, so demand still rises",
        "Efficient hardware always uses more electricity",
        "Efficiency gains only apply during training",
      ],
      "Efficiency lowers cost per use, which can drive more use: total demand may still rise.",
    ),
    {
      type: "multi",
      q: "Which follow the lecture's advice for designing sustainable AI? Select all that apply.",
      o: [
        "Choose the smallest system that meets the need",
        "Improve data quality and software efficiency first",
        "Measure over the full service life",
        "Add capacity before improving utilisation",
      ],
      a: [0, 1, 2],
      why: "Improve data, software and hardware utilisation before scaling capacity, not after.",
    },
  ]);
})();
