/* Data Science Lecture 17 workshop (17.W): launch Parrot for exam season. Pick a model size, a number of servers and
   where the electricity comes from, and meet the peak, the quality bar and a carbon budget with nothing to spare.
   No code, no typing. The figures are illustrative round numbers (the slides give none). */
(function () {
  const S = NIC.shared.ds17;
  const N = NIC;
  const { qs, takeaways, header } = N;
  const L = N.LESSONS;
  const { reg, mc, pr, st, stats, setStats, group, labelled } = S;

  /* Model sizes: quality score, Wh per answer, answers per second one server can give. */
  const MODELS = {
    small: { n: "Small", q: 72, wh: 0.25, rate: 40 },
    medium: { n: "Medium", q: 84, wh: 0.5, rate: 15 },
    large: { n: "Large", q: 88, wh: 2, rate: 4 },
  };
  const LAB = { peak: 120, bar: 80, uses: 2e6, idle: 5, budget: 100 };
  /** One launch plan: model key, servers, grid g CO2 per kWh. */
  function launch(m, servers, g) {
    const M = MODELS[m],
      cap = servers * M.rate,
      need = Math.ceil(LAB.peak / M.rate),
      kwh = (LAB.uses * M.wh) / 1000 + servers * LAB.idle;
    return { cap, need, kwh, kg: (kwh * g) / 1000, q: M.q, peak: cap >= LAB.peak, good: M.q >= LAB.bar };
  }
  const best = launch("medium", 8, 50);
  if (best.kwh !== 1040 || best.kg !== 52 || !best.peak || launch("medium", 8, 250).kg <= LAB.budget)
    throw new Error("ds17 workshop: the launch numbers changed");
  S.launch = launch;
  S.LAB = LAB;

  function sandbox(stage, api) {
    const v = { m: "small", n: 2, g: 250 };
    stage.innerHTML = `<div class="card ds17-ws"><div class="card-head"><h2>Parrot's exam-season launch</h2><span class="tag">${LAB.peak} answers/s at peak</span></div>
      <div class="controls" data-m style="justify-content:center"></div>
      <div class="controls" data-n style="justify-content:center"></div>
      <div class="controls" data-g style="justify-content:center"></div>
      ${stats([
        ["violet", "Quality"],
        ["blue", "Answers/s at peak"],
        ["teal", "Energy per day"],
        ["rose", "CO₂ per day"],
      ])}<div class="fig-cap" data-c></div></div>`;
    const $ = (s) => qs(s, stage);
    const sl = N.slider("Servers", 1, 12, 1, v.n, (x) => `${x}`);
    $("[data-n]").append(sl);
    const draw = () => {
      v.n = sl.value;
      const p = launch(v.m, v.n, v.g);
      setStats(stage, [`${p.q} / 100`, `${p.cap} of ${LAB.peak}`, `${group(p.kwh)} kWh`, `${group(p.kg)} kg`]);
      const lacks = [];
      if (!p.good) lacks.push(`quality ${p.q} is under the bar of ${LAB.bar}`);
      if (!p.peak) lacks.push(`${p.cap} answers/s cannot keep up with ${LAB.peak}`);
      if (p.peak && v.n > p.need)
        lacks.push(`${v.n - p.need} server${v.n - p.need > 1 ? "s sit" : " sits"} idle at peak`);
      $("[data-c]").innerHTML = lacks.length
        ? `Not yet: ${lacks.join("; ")}.`
        : `Ready: quality ${p.q}, ${p.cap} answers/s, ${group(p.kg)} kg CO₂ a day. Carbon budget: <b>${LAB.budget} kg</b>.`;
      stage.dataset.kg = p.kg;
      if (p.peak && api.done("peak"))
        api.say("Enough capacity for the rush. Now check the answers are actually good enough.", "happy");
      if (p.peak && p.good && api.done("quality"))
        api.say(`Quality ${p.q} clears the bar and the peak is covered.`, "determined");
      if (p.peak && p.good && v.n === p.need && api.done("trim"))
        api.say(`${v.n} servers, not one more: spare capacity still burns ${LAB.idle} kWh a day each.`, "love");
      if (p.peak && p.good && v.n === p.need && p.kg <= LAB.budget && api.done("carbon"))
        api.say(`${group(p.kg)} kg: the same electricity on a cleaner grid. Energy is not carbon.`, "laugh");
    };
    labelled($("[data-m]"), "Model", "small:Small|medium:Medium|large:Large", v.m, (x) => ((v.m = x), draw()));
    labelled($("[data-g]"), "Grid", "50:Windy night|250:Average day|700:Coal-heavy evening", String(v.g), (x) => {
      v.g = +x;
      draw();
    });
    sl.onInput(draw);
    draw();
  }

  reg({
    id: "ds17-lab",
    order: 90,
    workshop: true,
    num: "17.W",
    title: "Workshop: launch Parrot for exams",
    blurb: "No code. Pick a model size, servers and a grid to meet the peak, the quality bar and a carbon budget.",
    render(root, life) {
      root.appendChild(header(this, ""));
      N.workshop(root, life, {
        who: "pebble",
        intro: `Exam season: Parrot must answer ${LAB.peak} questions a second at peak, with quality of at least ${LAB.bar}, on no more than ${LAB.budget} kg of CO₂ a day.`,
        missions: [
          {
            id: "peak",
            t: "Survive the rush",
            d: `Get <b>Answers/s at peak</b> to ${LAB.peak} or more.`,
            hint: "Add servers, or pick a model that answers faster on each server.",
          },
          {
            id: "quality",
            t: "Good enough answers",
            d: `Meet the peak <b>and</b> get <b>Quality</b> to ${LAB.bar} or more.`,
            hint: "The small model is fast but its answers fall short. The large one needs too many servers.",
          },
          {
            id: "trim",
            t: "Nothing idle",
            d: "Meet the peak and the quality bar with <b>no more servers than you need</b>.",
            hint: `Medium answers 15 a second per server: how many servers make ${LAB.peak}?`,
          },
          {
            id: "carbon",
            t: "Within the carbon budget",
            d: `Keep all of that and get <b>CO₂ per day</b> to ${LAB.budget} kg or less.`,
            hint: "The electricity is the same everywhere. Change where and when it comes from.",
          },
        ],
        build(stage, api) {
          sandbox(stage, api);
        },
      });
      root.appendChild(
        pr(
          "ds17-lab-1",
          "Why can't the <b>Large</b> model meet the peak, even with all 12 servers?",
          [
            "Each server gives it only 4 answers a second",
            "Its answers are below the quality bar",
            "The grid cannot supply that much power",
          ],
          "12 × 4 = 48 answers a second, far below 120. A model too costly or slow for its task may be the wrong system choice.",
        ),
      );
      root.appendChild(
        pr(
          "ds17-lab-2",
          "Your plan uses 1,040 kWh a day on every grid. Why does its CO₂ range from 52 to 728 kg?",
          [
            "Emissions depend on how the electricity is made",
            "The servers work harder on a dirty grid",
            "Coal power makes each answer take longer",
          ],
          "Energy is not carbon: the same electricity has very different emissions on a windy grid and a coal-heavy one.",
        ),
      );
      root.appendChild(
        takeaways(
          [
            "Serving needs capacity for the <b>peak</b>, at a quality the task needs.",
            "Choose the <b>smallest system</b> that meets quality and latency; idle capacity still costs energy.",
            "<b>Energy is not carbon</b>: where and when the electricity is made changes the emissions.",
          ],
          "Meet the need, nothing more, on clean power.",
        ),
      );
    },
  });

  L["ds17-lab"] = {
    sum: `Launch Parrot for exam season: meet a ${LAB.peak} answers-a-second peak at quality ${LAB.bar}+, with no idle servers, on at most ${LAB.budget} kg of CO₂ a day.`,
    steps: [
      st(
        "What you will practise",
        "<p>Three choices: the <b>model size</b> (small is fast but weaker, large is strong but slow and hungry), the number of <b>servers</b>, and the <b>grid</b> the electricity comes from. Quality, capacity, energy and CO₂ update as you choose.</p>",
        N.fig.flow([
          { t: "Peak", s: "enough capacity", c: "blue" },
          { t: "Quality", s: "good enough", c: "violet" },
          { t: "Trim", s: "nothing idle", c: "amber" },
          { t: "Carbon", s: "clean power", c: "teal" },
        ]),
        mc(
          "Which choice changes Parrot's CO₂ without changing its energy use?",
          ["The grid", "The model size", "The number of servers"],
          "Model size and servers change how much electricity is used. The grid changes only how that electricity was produced, and so the emissions.",
        ),
      ),
      st(
        "Energy per day",
        `<p>Energy per day = answers per day × energy per answer, plus a little for every server kept running (${LAB.idle} kWh a day each, idle or busy). Parrot gives ${group(LAB.uses)} answers a day.</p>`,
        N.fig.flow([
          { t: "Answers", s: "2 million a day", c: "blue" },
          { t: "× Wh each", s: "by model size", c: "violet" },
          { t: "+ Servers", s: "5 kWh a day each", c: "amber" },
        ]),
        mc(
          "Why does adding servers you don't need raise the energy per day?",
          [
            "Each running server uses energy even when idle",
            "More servers make every answer longer",
            "Extra servers lower the quality of answers",
          ],
          "Idle capacity still consumes energy, which is why the lecture says to account for it in the whole-system impact.",
        ),
      ),
    ],
  };
})();
