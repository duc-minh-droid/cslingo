/* Data Science (COM3021), Lecture 17: scalability and sustainability of generative AI.
   This part: shared helpers (NIC.shared.ds17, drawing pieces borrowed from NIC.shared.ds16), the models behind the demos
   (training compute C = 6ND, the serving pipeline whose slowest stage sets the pace, energy and carbon per day) and the
   demos of 17.3 (compute counter), 17.5 (moving bottleneck) and 17.6 (energy is not carbon). Lessons are in
   ds-l17-02.js and ds-l17-03.js. Running example: Parrot, a chat assistant that answers students' questions.
   The demos' energy, grid and throughput figures are illustrative round numbers, not measurements (the slides give none). */
(function () {
  const S = (NIC.shared.ds17 = NIC.shared.ds17 || {});
  const D = NIC.shared.ds16;
  const N = NIC;
  const { qs } = N;
  const reg = (m) => N.register({ subject: "ds", lecture: 17, ...m });
  const { mc, pr, st, mm, fm, seg, stats, setStats, svg, tx, tint, box, arrow } = D;
  Object.assign(S, { reg, mc, pr, st, mm, fm, seg, stats, setStats, svg, tx, tint, box, arrow });

  /** 5.88e23 -> "5.88 × 10<sup>23</sup>" (plain: "5.88 × 10²³"). */
  const sci = (v, plain = false) => {
    const e = Math.floor(Math.log10(v) + 1e-9),
      m = +(v / 10 ** e).toFixed(2);
    return plain ? `${m} × 10${[...String(e)].map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]).join("")}` : `${m} × 10<sup>${e}</sup>`;
  };
  /** Seconds -> a friendly duration. */
  const dur = (s) => {
    const d = s / 86400;
    if (d < 1) return `${fm(s / 3600)} hours`;
    if (d < 365) return `${fm(d)} days`;
    return `${fm(d / 365)} years`;
  };
  const group = (n) => Math.round(n).toLocaleString("en-GB");
  /** A row of segmented buttons with a small label in front. */
  const labelled = (row, label, spec, v, cb) => {
    row.insertAdjacentHTML("beforeend", `<span class="ds17-lbl">${label}</span>`);
    seg(row, spec, v, cb);
  };
  Object.assign(S, { sci, dur, group, labelled });

  /* ---------- 17.3: training compute ---------- */
  /** C ≈ 6ND: forward 2ND, backward 2ND for the weight gradients, 2ND for the previous layer's gradient. */
  const compute = (n, d) => 6 * n * d;
  const passes = (n, d) => [
    ["Forward", "layer output", 2 * n * d],
    ["Backward", "weight gradients", 2 * n * d],
    ["Backward", "previous layer's gradient", 2 * n * d],
  ];
  const WORKED = { n: 70e9, d: 1.4e12 };
  if (sci(compute(WORKED.n, WORKED.d), true) !== "5.88 × 10²³") throw new Error("ds17: 6ND worked example is wrong");
  Object.assign(S, { compute, passes, WORKED });

  function flopsFig(b) {
    b.innerHTML = `${'<div class="controls" style="justify-content:center"></div>'.repeat(3)}<div></div>${stats([
      ["blue", "Training work C"],
      ["amber", "Time on the cluster"],
    ])}<div class="fig-cap"></div>`;
    const v = { n: 70e9, d: 1.4e12, r: 1e18 };
    const draw = () => {
      const c = compute(v.n, v.d),
        p = passes(v.n, v.d);
      let g = "";
      p.forEach(([name, what, f], i) => {
        g += box(10 + i * 180, 10, 166, 70, `${name}: 2ND`, i ? "violet" : "blue", what);
        g += tx(93 + i * 180, 104, sci(f, true), { s: 12, c: "var(--text-dim)", w: 700 });
      });
      g += box(150, 122, 240, 44, `Total C ≈ 6ND`, "amber", "", true);
      b.children[3].innerHTML = svg(540, 176, g, `Three passes of 2ND each make C ≈ 6ND`);
      const t = c / v.r;
      setStats(b, [`${sci(c, true)} FLOPs`, dur(t)]);
      b.lastChild.innerHTML = `N = ${v.n / 1e9} billion parameters × D = ${v.d >= 1e12 ? `${v.d / 1e12} trillion` : `${v.d / 1e9} billion`} tokens: C ≈ 6ND = <b>${sci(c)}</b> FLOPs. At a sustained ${v.r === 1e17 ? "100 PFLOP/s" : v.r === 1e18 ? "1 EFLOP/s" : "10 EFLOP/s"}, that takes about <b>${dur(t)}</b>.`;
      Object.assign(b.dataset, { c: sci(c, true), t: dur(t) });
    };
    labelled(b.children[0], "Parameters N", "1e9:1 B|7e9:7 B|70e9:70 B|400e9:400 B", "70e9", (x) => {
      v.n = +x;
      draw();
    });
    labelled(b.children[1], "Tokens D", "2e10:20 B|3e11:300 B|1.4e12:1.4 T|1.5e13:15 T", "1.4e12", (x) => {
      v.d = +x;
      draw();
    });
    labelled(b.children[2], "Sustained speed", "1e17:100 PFLOP/s|1e18:1 EFLOP/s|1e19:10 EFLOP/s", "1e18", (x) => {
      v.r = +x;
      draw();
    });
    draw();
  }

  /* ---------- 17.5: the slowest stage sets the pace ---------- */
  const PIPE = [
    { k: "feed", n: "Data feed (network)", cap: 150, c: "teal" },
    { k: "mem", n: "Memory", cap: 100, c: "blue" },
    { k: "acc", n: "Accelerators", cap: 60, c: "violet" },
  ];
  const DEMAND = 200;
  /** Answers per second through the pipeline with ups[i] doublings of stage i: the slowest stage wins. */
  const pace = (ups) => {
    const caps = PIPE.map((s, i) => s.cap * 2 ** ups[i]),
      rate = Math.min(...caps);
    return { caps, rate, slow: caps.indexOf(rate) };
  };
  /* The order the bottleneck moves in when you always upgrade the current bottleneck. */
  const TOUR = (() => {
    const ups = [0, 0, 0],
      out = [pace(ups)];
    while (out[out.length - 1].rate < DEMAND) {
      ups[out[out.length - 1].slow]++;
      out.push(pace(ups));
    }
    return out;
  })();
  if (TOUR.map((p) => p.slow).join() !== "2,1,2,0,1" || TOUR[TOUR.length - 1].rate !== 200)
    throw new Error("ds17: the bottleneck tour changed");
  Object.assign(S, { PIPE, DEMAND, pace, TOUR });

  function bottleneckFig(b) {
    const ups = [0, 0, 0];
    b.innerHTML = `<div></div><div class="controls ds17-ups" style="justify-content:center"></div>${stats([
      ["blue", "Answers per second"],
      ["rose", "Bottleneck"],
    ])}<div class="fig-cap"></div>`;
    const row = b.children[1];
    row.innerHTML =
      PIPE.map((s, i) => `<button class="btn small" data-i="${i}">Speed up ${s.n.split(" ")[0]}</button>`).join("") +
      `<button class="btn small ghost" data-reset>Reset</button>`;
    const draw = () => {
      const p = pace(ups),
        W = 540,
        X = (v) => 150 + (v / 600) * (W - 170);
      let g = "";
      PIPE.forEach((s, i) => {
        const y = 12 + i * 46,
          hot = i === p.slow;
        g += tx(140, y + 24, s.n.split(" (")[0], { a: "end", s: 12 });
        g += `<rect x="${X(0)}" y="${y + 6}" width="${X(p.caps[i]) - X(0)}" height="26" rx="6" fill="${tint(hot ? "rose" : s.c, 40)}" stroke="var(--${hot ? "rose" : s.c})" stroke-width="2"/>`;
        g += tx(X(p.caps[i]) + 6, y + 24, `${p.caps[i]}/s`, { a: "start", s: 11, c: "var(--text-dim)", w: 700 });
      });
      g += `<line x1="${X(DEMAND)}" y1="6" x2="${X(DEMAND)}" y2="150" stroke="var(--amber)" stroke-width="2.5" stroke-dasharray="6 5"/>`;
      g += tx(X(DEMAND), 168, `demand at peak: ${DEMAND}/s`, { s: 11, c: "var(--amber-ink)" });
      b.firstChild.innerHTML = svg(
        W,
        176,
        g,
        `Stages handle ${p.caps.join(", ")} answers per second; the slowest sets the pace`,
      );
      setStats(b, [`${p.rate}/s`, PIPE[p.slow].n.split(" (")[0]]);
      row.querySelectorAll("[data-i]").forEach((x) => (x.disabled = ups[+x.dataset.i] >= 2));
      const moved = ups.some(Boolean);
      b.lastChild.innerHTML =
        p.rate >= DEMAND
          ? `<b>${p.rate} answers a second</b> meets the peak. Every stage had to keep up, not just the fast one.`
          : moved
            ? `Now <b>${PIPE[p.slow].n.split(" (")[0].toLowerCase()}</b> is the slowest stage, so the service still manages only ${p.rate}/s. The bottleneck moved.`
            : `The service runs at the pace of its <b>slowest stage</b>: ${p.rate} answers a second. Tap a button to double one stage.`;
      Object.assign(b.dataset, { rate: p.rate, slow: PIPE[p.slow].k });
    };
    row.addEventListener("click", (e) => {
      const t = e.target.closest("button");
      if (!t) return;
      if (t.hasAttribute("data-reset")) ups.fill(0);
      else ups[+t.dataset.i] = Math.min(2, ups[+t.dataset.i] + 1);
      draw();
    });
    draw();
  }

  /* ---------- 17.6: energy, carbon, uses ---------- */
  const WH = 0.5; // Wh per answer today (illustrative)
  const GRID = [
    ["wind", "Windy night", 50],
    ["avg", "Average day", 250],
    ["coal", "Coal-heavy evening", 700],
  ];
  /** kWh and kg of CO2 per day for `uses` answers at `wh` Wh each on a grid of `g` grams per kWh. */
  const footprint = (uses, wh, g) => {
    const kwh = (uses * wh) / 1000;
    return { kwh, kg: (kwh * g) / 1000 };
  };
  const f0 = footprint(2e6, WH, 250);
  if (f0.kwh !== 1000 || f0.kg !== 250) throw new Error("ds17: footprint example changed");
  Object.assign(S, { WH, GRID, footprint });

  function carbonFig(b) {
    b.innerHTML = `${'<div class="controls" style="justify-content:center"></div>'.repeat(2)}<div class="controls" style="justify-content:center"></div><div></div>${stats(
      [
        ["teal", "Energy per day"],
        ["rose", "CO₂ per day"],
      ],
    )}<div class="fig-cap"></div>`;
    const v = { g: 250, eff: 1 };
    const sl = N.slider("Answers per day", 1, 6, 1, 2, (x) => `${x} million`);
    b.children[2].append(sl);
    const draw = () => {
      const uses = sl.value * 1e6,
        wh = WH / v.eff,
        f = footprint(uses, wh, v.g);
      const g =
        box(4, 14, 120, 56, `${fm(wh, 2)} Wh`, "blue", "per answer") +
        tx(140, 48, "×", { s: 20 }) +
        box(156, 14, 120, 56, `${sl.value} M`, "amber", "answers") +
        tx(292, 48, "×", { s: 20 }) +
        box(308, 14, 108, 56, `${v.g} g`, "violet", "CO₂ per kWh") +
        tx(432, 48, "=", { s: 20 }) +
        box(446, 14, 90, 56, `${group(f.kg)} kg`, "rose", "per day", true) +
        tx(270, 100, "illustrative numbers: the slides give none", { s: 11, c: "var(--text-dim)", w: 700 });
      b.children[3].innerHTML = svg(
        540,
        110,
        g,
        `${fm(wh, 2)} Wh per answer times ${sl.value} million answers on a ${v.g} g per kWh grid`,
      );
      setStats(b, [`${group(f.kwh)} kWh`, `${group(f.kg)} kg`]);
      const rebound = v.eff === 2 && sl.value >= 4;
      b.lastChild.innerHTML = rebound
        ? `Each answer now needs half the energy, but there are ${sl.value / 2 >= 2 ? "at least twice" : "more"} as many answers: the <b>total</b> has not gone down. Efficiency can raise use.`
        : v.g === 50
          ? "Same electricity, far less carbon: the grid is mostly wind tonight. <b>Energy is not carbon.</b>"
          : v.g === 700
            ? "Same workload, same electricity, but this grid burns coal: <b>much more carbon</b>."
            : "Energy per day = energy per answer × answers. Carbon then depends on <b>how the electricity was made</b>.";
      Object.assign(b.dataset, { kwh: f.kwh, kg: f.kg });
    };
    labelled(b.children[0], "Where and when", GRID.map(([, n, g]) => `${g}:${n}`).join("|"), "250", (x) => {
      v.g = +x;
      draw();
    });
    labelled(b.children[1], "Efficiency", "1:Today|2:Twice as efficient", "1", (x) => {
      v.eff = +x;
      draw();
    });
    sl.onInput(draw);
    draw();
  }

  Object.assign(S, { flopsFig, bottleneckFig, carbonFig });
  S.qs = qs;
})();
