/* Data Science Lecture 17 (scalability and sustainability of generative AI): the boss quiz. New scenario: Lumen, a
   museum's AI guide that answers visitors' questions about the paintings on their phones. */
(function () {
  const S = NIC.shared.ds17;
  const { svg, box, arrow } = S;

  const pathFig = svg(
    540,
    100,
    [
      ["Prompt", "teal"],
      ["Queue + route", "blue"],
      ["Generation", "violet"],
      ["Answer", "teal"],
    ]
      .map(
        ([n, c], i) =>
          `<g data-pick="${n}" data-k="${n}">${box(4 + i * 136, 20, 122, 56, n, c)}</g>` +
          (i < 3 ? arrow(128 + i * 136, 48, 138 + i * 136, 48) : ""),
      )
      .join(""),
    "Lumen's request path: prompt, queue and routing, generation, answer",
  );

  NIC.registerBoss({
    id: "ds17-boss",
    subject: "ds",
    lecture: 17,
    title: "Lecture 17 boss quiz",
    blurb: "Ten questions set in a museum: kinds of scale, training compute, data, serving bottlenecks and footprint.",
    lede: "A new scenario: <b>Lumen</b> is a museum's AI guide. Visitors point their phone at a painting and ask questions; Lumen answers in seconds. The museum wants it in every gallery in the country. Help its team scale it, and keep its footprint honest.",
    qs: [
      {
        type: "match",
        q: "Match each of Lumen's goals to the kind of scale it describes.",
        pairs: [
          ["Capability", "Answer questions about sculptures as well as paintings, reliably"],
          ["Training scale", "Build the next model from ten times more art-history text"],
          ["Serving scale", "Answer 5,000 visitors at once on a free-entry Sunday"],
        ],
        why: "Capability is what useful tasks it can do; training scale is the data and computation used to build it; serving scale is how many requests it answers at acceptable speed, quality and cost.",
      },
      {
        type: "cat",
        q: "Sort each of Lumen's activities: training or inference?",
        buckets: ["Training", "Inference"],
        items: [
          ["Adjusting the weights on a million gallery labels", 0],
          ["A tuning run that failed after two days", 0],
          ["Evaluating a new model before release", 0],
          ["Answering “who painted this?” for a visitor", 1],
          ["Describing a painting aloud for a blind visitor", 1],
          ["Translating a caption into Spanish on request", 1],
        ],
        why: "Training builds the model (including failed runs, tuning and evaluation); inference uses the saved model to answer each new request.",
      },
      {
        type: "mcq",
        q: "Lumen's next model has N = 7 billion parameters and is trained on D = 1 trillion tokens. Using C ≈ 6ND, about how much training work is that?",
        o: ["4.2 × 10²² FLOPs", "7 × 10²¹ FLOPs", "1.4 × 10²² FLOPs", "4.2 × 10²¹ FLOPs"],
        a: 0,
        why: "6 × 7 × 10⁹ × 10¹² = 42 × 10²¹ = 4.2 × 10²² FLOPs. Forgetting the 6 gives 7 × 10²¹; using 2ND (forward only) gives 1.4 × 10²².",
      },
      {
        type: "pick",
        q: "Lumen's model writes answers quickly, but at peak times visitors wait ages before anything starts. Tap the stage where the time is most likely going.",
        fig: pathFig,
        a: "Queue + route",
        why: "The delay a user sees is network time, queueing and generation. Fast generation with long waits at peak points to requests queueing.",
      },
      {
        type: "multi",
        q: "Lumen's team doubles its training data by scraping more of the web. Which extra work or risks come with it? Select all that apply.",
        o: [
          "Storage and cleaning",
          "Deduplicating repeated pages",
          "Checking provenance and permissions",
          "Controlling who can access it",
          "A guarantee of better answers",
          "Less computation per training run",
        ],
        a: [0, 1, 2, 3],
        why: "More data means storage, cleaning, deduplication and access control, and its provenance matters as much as its volume. More data does not guarantee better answers and needs more compute, not less.",
      },
      {
        type: "order",
        q: "Lumen's serving stages manage: data feed 150, memory 100, accelerators 60 answers a second. You always double the current slowest stage. Put the bottlenecks in the order you meet them.",
        items: ["Accelerators (60)", "Memory (100)", "Accelerators again (120)", "Data feed (150)"],
        why: "The slowest stage sets the pace: 60 → double accelerators to 120, now memory at 100 → double to 200, now accelerators at 120 → double to 240, now the data feed at 150. Each fix exposes the next limit.",
      },
      {
        type: "mcq",
        q: "Lumen moves its servers from a coal-heavy region to one powered mostly by wind, with the same hardware and workload. What happens?",
        o: [
          "Same energy, lower emissions",
          "Less energy, same emissions",
          "Less energy and lower emissions",
          "Same energy, same emissions",
        ],
        a: 0,
        why: "Energy use measures electricity consumed; emissions depend on how that electricity was produced. The workload is unchanged, so the energy is too.",
      },
      {
        type: "cat",
        q: "Which of these belong in Lumen's whole-system impact, beyond the energy of one answer?",
        buckets: ["Count it", "Not an impact"],
        items: [
          ["The number of questions visitors ask", 0],
          ["Training the model", 0],
          ["Servers kept idle for busy Sundays", 0],
          ["Making and replacing the hardware", 0],
          ["The paintings' frame colours", 1],
          ["The museum's opening hours sign", 1],
        ],
        why: "Use-stage impact is impact per use × number of uses; then account for training, idle capacity and the hardware life cycle.",
      },
      {
        type: "mcq",
        q: "Lumen's answers become twice as efficient, the museum makes it free, and visitors ask four times as many questions. What happened to the total energy?",
        o: ["It doubled", "It halved", "It stayed the same", "It quadrupled"],
        a: 0,
        why: "Half the energy per answer × four times the answers = twice the total. Efficiency gains can lower cost and increase use, so total demand can still rise.",
      },
      {
        type: "multi",
        q: "Which choices follow the lecture's advice on designing Lumen for sustainability? Select all that apply.",
        o: [
          "Use the smallest model that meets quality and latency needs",
          "Improve data quality and software efficiency before adding servers",
          "Measure the footprint over the service's whole life",
          "Revisit the choices as visitor demand changes",
          "Always pick the largest model available",
          "Measure one answer once and stop there",
        ],
        a: [0, 1, 2, 3],
        why: "Choose the smallest system that meets the need; improve data, software and utilisation before scaling capacity; measure over the full service life and revisit as demand changes.",
      },
    ],
  });
})();
