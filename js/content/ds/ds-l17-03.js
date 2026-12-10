/* Data Science (COM3021), Lecture 17: scalability and sustainability of generative AI.
   This part: the lessons 17.4 (ds17-data), 17.5 (ds17-serve) and 17.6 (ds17-green). Helpers and demos come from
   ds-l17-01.js and ds-l17-02.js through NIC.shared.ds17. */
(function () {
  const S = NIC.shared.ds17;
  const N = NIC;
  const { takeaways, header } = N;
  const F = N.fig,
    L = N.LESSONS;
  const { reg, mc, pr, st, mm, svg, tx, box, arrow, card, TOUR, DEMAND } = S;

  /* ============ 17.4 Data in, model size out ============ */
  reg({
    id: "ds17-data",
    order: 4,
    num: "17.4",
    title: "Better data, the right size",
    blurb: "Where training data comes from, why quality beats quantity, and what model size really costs.",
    render(root) {
      root.appendChild(header(this, ""));
      root.appendChild(
        takeaways(
          [
            "More data means more work: <b>storage, cleaning, deduplication, access control</b>. <b>Provenance and permissions</b> matter as much as volume.",
            "<b>Curation</b> removes repeated, wrong or badly labelled examples; better data can beat more data.",
            "Bigger models need more <b>memory and computation</b>; a model too costly or slow for its task is the wrong choice.",
          ],
          "Clean data, right-sized model.",
        ),
      );
    },
  });

  L["ds17-data"] = {
    sum: "Training data has sources, costs and permissions; <b>curated</b> data can be worth more than more data; and a bigger model costs memory and compute that the task may not need.",
    steps: [
      st(
        "Where the examples come from",
        `<p>Parrot learns from text. Training material can include <b>licensed text</b>, <b>public web pages</b>, <b>code</b>, <b>books</b>, <b>images</b> and other sources.</p><p>Collecting more of it also creates work: <b>storage</b>, <b>cleaning</b>, <b>deduplication</b> and <b>access control</b>. And the <b>provenance and permissions</b> of the data (where it came from, whether you may use it) matter <b>as much as its volume</b>.</p>`,
        F.flow([
          { t: "Sources", s: "web, books, code", c: "teal" },
          { t: "Store + clean", s: "deduplicate", c: "blue" },
          { t: "Check rights", s: "provenance", c: "amber" },
          { t: "Train", s: "the model", c: "violet" },
        ]),
        mc(
          "Parrot's team finds a huge pile of past exam answers online, with no clear owner. What should worry them most?",
          [
            "Whether they have permission to use it",
            "Whether the pile is large enough",
            "Whether it is stored as plain text",
          ],
          "Provenance and permissions matter as much as volume: data you may not use is a liability, however big it is.",
        ),
      ),
      st(
        "Quality beats quantity",
        `<p>Revising from a textbook full of copy-paste errors and repeated pages wastes time and teaches mistakes.</p><p>Repeated, incorrect or poorly labelled examples can <b>waste training effort</b> or <b>distort the model's behaviour</b>. <b>Curation</b> removes unsuitable material and improves the balance of useful examples. Better data can sometimes yield <b>more value than simply processing more data</b>.</p>`,
        svg(
          540,
          110,
          box(4, 24, 190, 62, "Raw pile", "rose", "repeats, errors") +
            arrow(196, 55, 252, 55, "amber") +
            box(254, 24, 120, 62, "Curate", "amber", "filter, balance") +
            arrow(376, 55, 410, 55, "amber") +
            box(412, 24, 124, 62, "Clean set", "teal", "smaller, better", true),
          "A raw pile of examples is curated into a smaller, cleaner set",
        ),
        mc(
          "Half of Parrot's examples are the same forum post copied thousands of times. What does removing the copies most likely do?",
          [
            "Saves training effort without losing much",
            "Makes the model forget how to answer",
            "Doubles the training work needed",
          ],
          "Duplicates waste compute and can skew behaviour. Deduplication is part of curation: less data, but more useful data.",
        ),
      ),
      st(
        "Bigger isn't automatically better",
        `<p>A lorry carries more than a bike, but you would not deliver one letter in a lorry.</p><p><b>Larger models</b> usually need <b>more memory</b> to hold their parameters and <b>more computation</b> to run. Size can support more capability, but the gain <b>depends on data, training and design</b>. A model that is <b>too costly or slow</b> for its task may be the wrong system choice.</p>`,
        svg(
          540,
          110,
          box(4, 20, 160, 66, "Small model", "teal", "less memory, fast") +
            box(190, 20, 160, 66, "Medium", "blue", "") +
            box(376, 20, 160, 66, "Large model", "violet", "more memory, slow") +
            tx(270, 104, "pick the size the task needs", { s: 11, c: "var(--text-dim)", w: 700 }),
          "Small, medium and large models trade memory and speed",
        ),
        mc(
          "Parrot's answers to simple spelling questions are just as good from a small model as a huge one. Which should serve them?",
          ["The small model", "The huge model", "Both, to compare every answer"],
          "If the small model meets the quality the task needs, the huge one only adds memory, compute, time and cost.",
        ),
      ),
    ],
  };

  /* ============ 17.5 Serving at scale ============ */
  reg({
    id: "ds17-serve",
    order: 5,
    num: "17.5",
    title: "Serving millions: the bottleneck moves",
    blurb: "Requests cost different amounts, many machines must coordinate, and speeding one stage exposes the next.",
    render(root) {
      root.appendChild(header(this, ""));
      const c = card("Keep up with the exam rush", `${DEMAND} answers a second`);
      root.appendChild(c);
      S.bottleneckFig(c.lastElementChild);
      root.appendChild(
        pr(
          "ds17-serve-1",
          "From the start, you double the <b>Accelerators</b> once. Why does the rate rise only to 100 a second, not 120?",
          [
            "Memory can only handle 100 a second",
            "The accelerators did not really get faster",
            "Demand dropped to 100 a second",
          ],
          "The accelerators now manage 120 a second, but memory manages only 100, so memory became the bottleneck.",
        ),
      );
      root.appendChild(
        takeaways(
          [
            "Requests differ: <b>longer prompts</b> need more input processing, <b>longer answers</b> more generation steps.",
            "Many machines help only while <b>communication and scheduling overhead</b> stay manageable.",
            "<b>Bottlenecks move</b>: improving one stage exposes the next. Serving must keep capacity for <b>peaks</b>.",
          ],
          "Speed up the slowest part, then look again.",
        ),
      );
    },
  });

  const [t0, t1] = TOUR;
  L["ds17-serve"] = {
    sum: "Serving costs depend on each request's length and type; the service runs on servers, accelerators, memory, networks, power and cooling; and the <b>slowest stage</b> sets the pace, so bottlenecks move.",
    steps: [
      st(
        "Not every question costs the same",
        `<p>A barista can make an espresso in a minute; a round of ten frappés takes much longer.</p><p>A <b>short factual answer</b> and a <b>long document summary</b> place very different demands on Parrot. <b>Longer prompts</b> need more <b>input processing</b>; <b>longer responses</b> need more <b>generation steps</b>. Images, audio, tool use and strict <b>latency</b> targets change the resource needs further.</p>`,
        svg(
          540,
          110,
          box(4, 20, 250, 66, "“Capital of France?”", "teal", "short in, short out") +
            box(286, 20, 250, 66, "“Summarise my 40-page notes”", "rose", "long in, long out"),
          "A short question compared with a long summary request",
        ),
        mc(
          "Which Parrot request needs the most generation steps?",
          ["“Write me a two-page essay plan”", "“Is 17 a prime number?”", "“Translate ‘hello’ into French”"],
          "Longer responses need more generation steps. A two-page plan is a far longer answer than a yes or a single word.",
        ),
      ),
      st(
        "Real machines, many of them",
        `<p>Parrot runs on <b>servers</b>, <b>accelerators</b>, <b>memory</b>, <b>storage</b> and <b>networking</b>, in a data centre that also needs <b>electrical distribution</b> and <b>cooling</b>. Software choices decide how well those physical resources are used.</p><p>A training job or a busy service can exceed one machine, so work is <b>spread across many devices</b> that must <b>coordinate and exchange data</b>. Adding machines helps <b>only while communication and scheduling overhead stay manageable</b>.</p>`,
        svg(
          540,
          130,
          [0, 1, 2]
            .map(
              (i) =>
                box(14 + i * 180, 10, 152, 52, `Machine ${i + 1}`, "blue", "part of the job") +
                arrow(90 + i * 180, 64, 90 + i * 180, 84, "amber"),
            )
            .join("") + box(14, 86, 512, 38, "Network exchange + coordination", "amber"),
          "Three machines each do part of the job and exchange data over the network",
        ),
        mc(
          "Parrot's team goes from 8 to 64 machines, but answers come no faster. What is a likely cause?",
          [
            "Coordination and data exchange now eat the gain",
            "Each machine became slower when others joined",
            "The model needs fewer machines to learn",
          ],
          "Machines that share a job must coordinate and exchange data. When that overhead grows, extra machines stop helping.",
        ),
      ),
      st(
        "The bottleneck moves",
        `<p>A service runs at the pace of its <b>slowest stage</b>. Faster accelerators do not help if <b>data arrives too slowly</b> or <b>memory is insufficient</b>, and more servers do not guarantee fast answers if requests <b>queue</b> or the <b>network is congested</b>. Parrot starts at ${t0.rate} answers a second; speed up a stage and watch where the limit goes next.</p>${mm(`<p>Answers per second = the smallest stage capacity. Start: min(150, 100, 60) = ${t0.rate}. Double the accelerators: min(150, 100, 120) = ${t1.rate}: memory is now the limit.</p>`)}`,
        (b) => S.bottleneckFig(b),
      ),
      st(
        "Paying for the peak",
        `<p>A shop needs enough tills for the Saturday rush, even though they sit idle on Tuesday morning.</p><p>A deployed model must keep <b>enough capacity for demand peaks</b>. Each request uses <b>compute</b> and may <b>occupy memory</b> while its answer is generated. <b>Latency, throughput and reliability</b> must be balanced against <b>energy and financial cost</b>.</p>`,
        F.flow([
          { t: "Latency", s: "fast answers", c: "blue" },
          { t: "Throughput", s: "many answers", c: "teal" },
          { t: "Reliability", s: "always up", c: "violet" },
          { t: "Cost", s: "energy and money", c: "amber" },
        ]),
        mc(
          "Why does Parrot pay for servers that sit half idle in the summer holidays?",
          [
            "Capacity must be ready for the exam-time peak",
            "Idle servers make answers more accurate",
            "Servers cannot be switched off once on",
          ],
          "A service must keep enough capacity available for demand peaks. That spare capacity costs money and energy even when quiet.",
        ),
      ),
    ],
    guide: [
      "Read the three bars: the red one is the slowest stage and sets the answers per second.",
      "Tap <b>Speed up Accelerators</b>, then keep speeding up whichever bar is red.",
      `Reach the amber demand line at ${DEMAND} a second, then answer the question after the demo.`,
    ],
  };

  /* ============ 17.6 Energy, carbon and water ============ */
  reg({
    id: "ds17-green",
    order: 6,
    num: "17.6",
    title: "Energy, carbon and water",
    blurb: "Where the electricity goes, why energy is not carbon, water for cooling, and measuring the whole system.",
    render(root) {
      root.appendChild(header(this, ""));
      const c = card("Parrot's daily footprint", "energy is not carbon");
      root.appendChild(c);
      S.carbonFig(c.lastElementChild);
      root.appendChild(
        pr(
          "ds17-green-1",
          "Keep the answers per day the same and move from <b>Coal-heavy evening</b> to <b>Windy night</b>. What changes?",
          [
            "Only the CO₂: the energy stays the same",
            "Both the energy and the CO₂ fall",
            "Only the energy: the CO₂ stays the same",
          ],
          "The workload uses the same electricity either way. Emissions depend on how that electricity was produced.",
        ),
      );
      root.appendChild(
        takeaways(
          [
            "Electricity powers the computers <b>and</b> the <b>cooling and power delivery</b> that support them.",
            "<b>Energy is not carbon</b>: emissions depend on where and when the electricity was made. <b>Water</b> use depends on cooling design and local context.",
            "Total impact = <b>impact per use × number of uses</b>, plus training, idle capacity and hardware life cycle. Choose the <b>smallest system</b> that meets the need.",
          ],
          "Measure the whole system, then right-size it.",
        ),
      );
    },
  });

  L["ds17-green"] = {
    sum: "AI's electricity feeds computers, cooling and power delivery; its carbon depends on the grid and its water on cooling and place. Judge the <b>whole system</b>, and design the smallest one that does the job.",
    steps: [
      st(
        "Where the electricity goes",
        `<p>Running a fridge also means running the kitchen's air conditioning, because the fridge pumps heat into the room.</p><p>Electricity powers the <b>computing equipment</b> (processors, memory, network) that trains and serves models. <b>Cooling</b> and <b>power-delivery</b> systems also consume energy to support that equipment. The share used by each part <b>varies with hardware, climate, design and utilisation</b>.</p>`,
        svg(
          540,
          130,
          box(4, 40, 140, 54, "Electricity", "amber", "supply") +
            arrow(146, 56, 220, 30, "amber") +
            arrow(146, 78, 220, 104, "amber") +
            box(222, 6, 314, 50, "Computing equipment", "blue", "processors, memory, network") +
            box(222, 78, 314, 46, "Cooling + power delivery", "teal"),
          "Electricity feeds the computing equipment and the cooling and power-delivery systems",
        ),
      ),
      st(
        "Energy is not carbon",
        `<p><b>Energy use</b> measures the electricity consumed. <b>Emissions</b> depend on <b>how that electricity was produced</b>. The same workload can have a very different carbon impact in <b>different places and at different times</b>. A credible comparison states the <b>energy boundary</b>, the <b>grid assumptions</b> and the <b>time period</b>.</p>`,
        (b) => S.carbonFig(b),
        mc(
          "Two reports compare Parrot with a rival but give only “kg of CO₂ per answer”. What else must they state to be credible?",
          [
            "The energy boundary, grid assumptions and time period",
            "The brand of processor and the model's name",
            "The number of engineers on each team",
          ],
          "The same energy gives different emissions on different grids and at different times, so a fair comparison states what was counted, which grid and when.",
        ),
      ),
      st(
        "Water and cooling",
        `<p>Some data centres use <b>water for cooling</b>, and generating the electricity can use water too. Cooling designs <b>trade water use against energy use</b>, cost and local conditions.</p><p>The <b>local water context</b> matters: the same amount of water can have very different effects in a wet place and in a drought.</p>`,
        F.flow([
          { t: "Water cooling", s: "less electricity", c: "blue" },
          { t: "Air cooling", s: "more electricity", c: "amber" },
          { t: "Local context", s: "wet or dry region", c: "teal" },
        ]),
        mc(
          "Parrot could move to a data centre with evaporative water cooling in a dry region. What is the main trade-off?",
          [
            "It may save energy but strain scarce local water",
            "It uses no electricity at all once installed",
            "Water cooling always lowers carbon emissions",
          ],
          "Cooling designs trade water against energy, and the local water context decides how much that water use matters.",
        ),
      ),
      st(
        "Measure it all, then shrink it",
        `<p>Per-request energy is useful, but the total also depends on the <b>number and type of requests</b>: <b>impact per use × number of uses</b> = use-stage impact. Then add <b>training</b>, <b>idle capacity</b> and the <b>hardware life cycle</b>.</p><p>Efficiency gains can lower cost and so <b>increase use</b>: total demand may still rise. Report <b>uncertainty</b>, and compare systems doing the <b>same task at similar quality</b>. To design for sustainability: choose the <b>smallest system</b> that meets quality and latency needs; improve <b>data quality, software efficiency and hardware utilisation</b> before adding capacity; and measure over the <b>full service life</b>.</p>`,
        F.flow([
          { t: "Per use", s: "energy per answer", c: "blue" },
          { t: "× Uses", s: "how many", c: "amber" },
          { t: "+ Rest", s: "training, idle, hardware", c: "violet" },
          { t: "Whole impact", s: "over its life", c: "rose" },
        ]),
        mc(
          "Parrot makes each answer twice as efficient, then usage triples. What happened to the total energy?",
          ["It went up", "It halved", "It stayed exactly the same"],
          "Half the energy per answer × three times the answers = 1.5 times the total. Efficiency lowered the cost and use rose: the total still grew.",
        ),
      ),
    ],
    guide: [
      "Pick <b>Windy night</b>, then <b>Coal-heavy evening</b>: the energy stays put while the CO₂ moves.",
      "Pick <b>Twice as efficient</b>, then slide the answers per day to 4 million or more.",
      "Answer the question after the demo.",
    ],
  };
})();
