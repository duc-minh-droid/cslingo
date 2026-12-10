/* Data Science (COM3021), Lecture 17: scalability and sustainability of generative AI.
   This part: the lessons 17.1 (ds17-scale), 17.2 (ds17-train) and 17.3 (ds17-flops). Helpers and demos come from
   ds-l17-01.js through NIC.shared.ds17. */
(function () {
  const S = NIC.shared.ds17;
  const N = NIC;
  const { el, takeaways, header } = N;
  const F = N.fig,
    L = N.LESSONS;
  const { reg, mc, pr, st, mm, svg, tx, box, arrow, sci, WORKED, compute } = S;
  const card = (title, tag) =>
    el(
      `<div class="card"><div class="card-head"><h2>${title}</h2><span class="tag">${tag}</span></div><div></div></div>`,
    );
  S.card = card;

  /* ---------- small static figures ---------- */
  const pathFig = () =>
    svg(
      540,
      130,
      box(4, 30, 116, 60, "Prompt", "teal", "from the user") +
        arrow(122, 60, 140, 60) +
        box(142, 30, 124, 60, "Service", "blue", "queue + route") +
        arrow(268, 60, 286, 60) +
        box(288, 30, 124, 60, "Model", "violet", "generation") +
        arrow(414, 60, 432, 60) +
        box(434, 30, 102, 60, "Answer", "teal", "back") +
        tx(270, 118, "network time + queueing + generation = the wait you see", {
          s: 11,
          c: "var(--text-dim)",
          w: 700,
        }),
      "A prompt goes through the service's queue and routing to the model, and the answer comes back",
    );
  const trainInfer = () =>
    svg(
      540,
      150,
      tx(70, 20, "TRAINING", { s: 11, c: "var(--violet-ink)" }) +
        box(4, 30, 140, 46, "Examples", "violet") +
        arrow(146, 53, 190, 53, "violet") +
        box(192, 30, 156, 46, "Adjust weights", "violet") +
        arrow(350, 53, 394, 53, "violet") +
        box(396, 30, 140, 46, "Saved model", "amber", "", true) +
        tx(70, 100, "INFERENCE", { s: 11, c: "var(--blue-ink)" }) +
        box(4, 104, 140, 42, "New prompt", "blue") +
        arrow(146, 125, 190, 125, "blue") +
        box(192, 104, 156, 42, "Use saved model", "blue") +
        arrow(350, 125, 394, 125, "blue") +
        box(396, 104, 140, 42, "Answer", "teal"),
      "Training turns examples into a saved model; inference uses the saved model to answer a new prompt",
    );

  /* ============ 17.1 What does "scale" mean? ============ */
  reg({
    id: "ds17-scale",
    order: 1,
    num: "17.1",
    title: "What does “scale” mean?",
    blurb: "Scaling generative AI is a system problem: three kinds of scale and the path from prompt to answer.",
    render(root) {
      root.appendChild(header(this, ""));
      root.appendChild(
        takeaways(
          [
            "Scaling is a <b>system</b> problem: data, models, hardware, electricity and user demand all interact.",
            "Three kinds of scale: <b>capability</b>, <b>training</b> and <b>serving</b>.",
            "The useful question: which constraint appears <b>next</b> when one part gets faster?",
          ],
          "More users, harder tasks, finite computers.",
        ),
      );
    },
  });

  L["ds17-scale"] = {
    sum: "Generative AI must serve more people and harder tasks without unlimited computers. Scale means <b>capability</b>, <b>training</b> or <b>serving</b>, and every part of the system can become the limit.",
    steps: [
      st(
        "Meet Parrot",
        `<p>Meet <b>Parrot</b>, a chat assistant that answers students' questions. It started with a hundred users in one college. Now a million students want it, at exam time, all at once.</p><p>Generative AI has to serve <b>more people</b> and <b>more demanding tasks</b> without <b>unlimited computing resources</b>. That is what this lecture means by scaling.</p>`,
        F.flow([
          { t: "100 users", s: "one college", c: "teal" },
          { t: "1 million", s: "exam season", c: "amber" },
          { t: "Same budget?", s: "computers are finite", c: "rose" },
        ]),
      ),
      st(
        "A system, not a single part",
        `<p>A restaurant with a faster oven still serves slowly if there is one waiter and a tiny fridge.</p><p>Scaling is a <b>system problem</b>: <b>data, models, hardware, electricity and user demand</b> all interact. So the useful question is not “how do we make one part faster?” but <b>which constraint appears next</b> when one part becomes faster.</p>`,
        F.cycle([
          { t: "Data", c: "teal" },
          { t: "Model", c: "violet" },
          { t: "Hardware", c: "blue" },
          { t: "Electricity", c: "amber" },
          { t: "Demand", c: "rose" },
        ]),
        mc(
          "Parrot's team buys faster chips. What is the most useful question to ask next?",
          [
            "Which part of the system now limits us",
            "How many more chips should we order",
            "Whether the chips have the newest design",
          ],
          "Scaling is a system problem: speeding one part up usually exposes the next constraint, so find it before spending more.",
        ),
      ),
      st(
        "Three kinds of scale",
        `<p>“Can Parrot get bigger?” means three different things:</p><p><b>Capability</b>: can it perform <b>more useful tasks reliably</b>? <b>Training scale</b>: how much <b>data and computation</b> can be used to build the model? <b>Serving scale</b>: how many <b>requests</b> can it answer at acceptable <b>speed, quality and cost</b>?</p>`,
        svg(
          540,
          100,
          box(4, 20, 170, 62, "Capability", "teal", "more tasks, reliably") +
            box(185, 20, 170, 62, "Training", "violet", "data + computation") +
            box(366, 20, 170, 62, "Serving", "blue", "requests answered"),
          "Capability, training and serving scale",
        ),
        mc(
          "Exam week: Parrot must answer 50 times more questions per minute without getting slower. Which kind of scale is that?",
          ["Serving scale", "Training scale", "Capability"],
          "Answering many requests at acceptable speed, quality and cost is serving scale. Training scale is about building the model; capability is about what tasks it can do.",
        ),
      ),
      st(
        "From prompt to answer",
        `<p>A student types a question. It travels to Parrot's <b>service</b>, which prepares the input and <b>routes</b> it to computing hardware. The <b>model generates</b> a response and the service sends it back.</p><p>The delay the student sees adds up <b>network time</b>, <b>queueing</b> and <b>generation time</b>. Any one of them can dominate.</p>`,
        pathFig(),
        mc(
          "The model generates answers quickly, yet students at peak time wait ages. Where is the time most likely going?",
          ["Waiting in the queue", "Training the model", "Typing the prompt"],
          "The user's delay is network time plus queueing plus generation. If generation is fast but demand is high, requests sit in the queue.",
        ),
      ),
    ],
  };

  /* ============ 17.2 Learn once, answer many times ============ */
  reg({
    id: "ds17-train",
    order: 2,
    num: "17.2",
    title: "Learn once, answer many times",
    blurb: "Training and inference, and why training costs far more than one successful run.",
    render(root) {
      root.appendChild(header(this, ""));
      root.appendChild(
        takeaways(
          [
            "<b>Training</b> adjusts the model's weights using many examples: large and occasional.",
            "<b>Inference</b> uses the saved model to answer a new request: it repeats on every use.",
            "Training cost includes <b>failed runs, tuning and evaluation</b>, plus hardware time, electricity, engineers and the data pipeline.",
          ],
          "Train rarely, serve constantly.",
        ),
      );
    },
  });

  L["ds17-train"] = {
    sum: "<b>Training</b> builds the model from many examples, occasionally and at great cost; <b>inference</b> uses it on every request. The cost of training is far more than one successful run.",
    steps: [
      st(
        "Study once, answer all year",
        `<p>A student studies for months, then answers questions in seconds for years.</p><p><b>Training</b> adjusts a model using <b>many examples</b> and substantial computation, and saves the result. <b>Inference</b> uses that <b>saved model</b> to answer a <b>new request</b>. Training is a <b>large, occasional</b> process; inference <b>repeats every time</b> the service is used.</p>`,
        trainInfer(),
        mc(
          "A student asks Parrot about photosynthesis. What happens to the model's weights?",
          [
            "Nothing: inference only uses the saved model",
            "They are adjusted using the student's question",
            "They are copied and trained again from scratch",
          ],
          "Answering is inference: the saved model is used as it is. Adjusting weights from examples is training, which happens separately.",
        ),
      ),
      st(
        "More than one run",
        `<p>A recipe book looks like one finished cake per page, but the kitchen baked dozens of flops to get there.</p><p>Training consumes compute over <b>many hours or days</b> and needs <b>repeated experiments</b>. <b>Failed runs</b>, <b>tuning</b> and <b>evaluation</b> all add to the effort, on top of the final successful run.</p>`,
        F.flow([
          { t: "Try", s: "a training run", c: "violet" },
          { t: "Tune", s: "fix and adjust", c: "amber" },
          { t: "Evaluate", s: "is it good?", c: "blue" },
          { t: "Again", s: "most runs fail", c: "rose" },
        ]),
      ),
      st(
        "What's on the bill",
        `<p>The final bill for training includes <b>hardware time</b>, <b>electricity</b>, <b>engineering work</b> and the <b>data pipeline</b> that collects and prepares the examples.</p><p>So the price of a model is never just “the computer for one run”.</p>`,
        svg(
          540,
          100,
          [
            ["Hardware time", "blue"],
            ["Electricity", "amber"],
            ["Engineers", "teal"],
            ["Data pipeline", "violet"],
          ]
            .map(([n, c], i) => box(4 + i * 134, 24, 126, 54, n, c))
            .join(""),
          "Hardware time, electricity, engineering work and the data pipeline",
        ),
        mc(
          "Parrot's finance lead budgets only for the final successful training run. What is missing?",
          [
            "The failed runs, tuning and evaluation",
            "The cost of answering each question",
            "Nothing: only the final run uses compute",
          ],
          "Repeated experiments, failed runs, tuning and evaluation all use compute too. Answering questions is inference, a separate (serving) cost.",
        ),
      ),
    ],
  };

  /* ============ 17.3 Counting the training work ============ */
  const C0 = compute(WORKED.n, WORKED.d);
  reg({
    id: "ds17-flops",
    order: 3,
    num: "17.3",
    title: "Counting the training work",
    blurb: "Estimate training compute with C ≈ 6ND, then turn it into time on a cluster.",
    render(root) {
      root.appendChild(header(this, ""));
      const c = card("Estimate a training run", "C ≈ 6ND");
      root.appendChild(c);
      S.flopsFig(c.lastElementChild);
      root.appendChild(
        pr(
          "ds17-flops-1",
          "Keep N and D fixed and switch the speed from <b>1 EFLOP/s</b> to <b>10 EFLOP/s</b>. What changes?",
          [
            "Only the time: the work C stays the same",
            "Both the work C and the time get smaller",
            "Only the work C: the time stays the same",
          ],
          "C ≈ 6ND depends only on parameters and tokens. A faster cluster does the same work in a tenth of the time.",
        ),
      );
      root.appendChild(
        takeaways(
          [
            "One multiply-add counts as <b>two FLOPs</b>.",
            "Forward ≈ 2ND, backward ≈ 2ND + 2ND, so training work <b>C ≈ 6ND</b> (N parameters, D tokens).",
            "<b>Sustained throughput</b> turns that work into elapsed time.",
          ],
          "Parameters × tokens × 6.",
        ),
      );
    },
  });

  L["ds17-flops"] = {
    sum: "Training a dense model takes about <b>C ≈ 6ND</b> floating-point operations for N parameters and D tokens; the cluster's <b>sustained throughput</b> sets how long that takes.",
    steps: [
      st(
        "Count the sums",
        `<p>To price a building job, count the bricks, then divide by how fast the team lays them.</p><p>For training we count <b>FLOPs</b> (floating-point operations). A <b>multiply-add</b>, the basic step inside a neural network, counts as <b>two FLOPs</b>: one multiply, one add. A dense layer with N parameters does about N multiply-adds per token, so <b>2N</b> FLOPs per token, or <b>2ND</b> for D tokens.</p>`,
        F.flow([
          { t: "Multiply", s: "1 FLOP", c: "blue" },
          { t: "Add", s: "1 FLOP", c: "blue" },
          { t: "= 2 FLOPs", s: "per multiply-add", c: "amber" },
        ]),
      ),
      st(
        "Three passes make 6ND",
        `<p>Training does three comparable matrix multiplications for every layer: the <b>forward</b> pass computes the layer's output (≈ 2ND), then the <b>backward</b> pass computes the <b>weight gradients</b> (≈ 2ND) and the <b>gradient for the previous layer</b> (≈ 2ND).</p><p>Add them: <b>C ≈ 3 × 2ND = 6ND</b>.</p>${mm(`<p>Example from the slides: N = 70 billion parameters, D = 1.4 trillion tokens. C ≈ 6 × (7 × 10<sup>10</sup>) × (1.4 × 10<sup>12</sup>) = ${sci(C0)} FLOPs.</p>`)}`,
        svg(
          540,
          120,
          box(4, 16, 166, 60, "Forward: 2ND", "blue", "layer output") +
            box(187, 16, 166, 60, "Backward: 2ND", "violet", "weight gradients") +
            box(370, 16, 166, 60, "Backward: 2ND", "violet", "previous layer") +
            tx(270, 106, "total training work  C ≈ 6ND", { s: 13, c: "var(--amber-ink)" }),
          "Forward 2ND plus two backward passes of 2ND each makes 6ND",
        ),
        mc(
          "Why is training about three times the work of the forward pass alone?",
          [
            "The backward pass does two comparable multiplications",
            "Each token is shown to the model three times",
            "Training stores three copies of every weight",
          ],
          "Forward is one matrix multiplication (2ND). Backward does two more: one for the weight gradients, one for the gradient passed to the previous layer.",
        ),
      ),
      st(
        "From work to waiting",
        `<p>The work C is fixed by N and D. How long it takes depends on the <b>sustained throughput</b>: the FLOPs per second the cluster actually delivers, not its peak on paper. Try different sizes and speeds.</p>`,
        (b) => S.flopsFig(b),
        mc(
          "Parrot's team doubles both the parameters N and the training tokens D. What happens to the training work C?",
          ["Four times as large", "Twice as large as before", "About the same as before"],
          "C ≈ 6ND: doubling N doubles C, and doubling D doubles it again, so 2 × 2 = 4 times the work.",
        ),
      ),
    ],
    guide: [
      "Start at <b>70 B</b> and <b>1.4 T</b>: the slides' example, 5.88 × 10<sup>23</sup> FLOPs.",
      "Switch the speed to <b>100 PFLOP/s</b> and watch only the time move.",
      "Then try <b>400 B</b> or <b>15 T</b> and watch the work itself change.",
    ],
  };
})();
