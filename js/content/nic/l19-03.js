/* l19-03: Lecture 19 lessons 19.4 and 19.5: the learning algorithm with its shrinking learning rate and neighbourhood (paint-wall demo), and unfolding, knots and uses (unfolding demo). Figures and demos come from l19-01.js (NIC.shared.nicL19). */
(function () {
  const N = NIC;
  const { takeaways, header } = N;
  const L = N.LESSONS,
    F = N.fig;
  const sh = NIC.shared.nicL19;
  const { C, pr, wallDemo, unfoldDemo } = sh;

  // ---------- 19.4 the learning algorithm (demo) ----------
  N.register({
    id: "l19-learn",
    lecture: 19,
    order: 4,
    num: "19.4",
    title: "Pull the neighbours along",
    blurb: "Co-operation: the winner and its neighbours move towards each paint, by less and less as training goes on.",
    render(root, life) {
      root.appendChild(
        header(
          this,
          "Wren's wall has 36 hooks. Each paint pulls its <b>winning hook</b> and the hooks <b>around it</b> a little closer to its colour.",
        ),
      );
      wallDemo(root, life);
      root.appendChild(
        pr(
          "l19-learn-1",
          "Switch to <b>Winner only</b> and train to the end. What does the wall look like? | A few coloured hooks in a sea of grey | Smooth bands of colour across the whole wall | Every hook turns the same colour | With no co-operation only winners move, so most hooks never change and neighbouring hooks are unrelated.",
        ),
      );
      root.appendChild(
        takeaways(
          [
            "Each step: pick a random input, find the BMU, move the BMU <b>and its neighbours</b> towards the input.",
            "The <b>learning rate</b> η starts large and shrinks: big changes early, small ones later.",
            "The <b>neighbourhood</b> starts large and shrinks too, so the map first sorts itself roughly, then fine-tunes.",
          ],
          "Compete for the input, co-operate with the neighbours, and calm down over time.",
        ),
      );
    },
  });

  L["l19-learn"] = {
    sum: "SOM learning algorithm: initialise small random weights and a large neighbourhood; repeatedly sample a random input, compute each node's Euclidean distance, find the BMU, and move the BMU and its neighbours towards the input with w(t+1) = w(t) + η(t)(x(t) − w(t)); repeat until the map converges. The learning rate η and the neighbourhood size both decrease over time.",
    steps: [
      {
        t: "Neighbours move too",
        b: `<p>When a red paint wins hook 14, Wren does not only repaint hook 14. Hooks 13, 15 and the ones above and below get a little redder too.</p><p>That is <b>co-operation</b>: the weights in the <b>BMU's neighbourhood</b> are updated, not just the winner's. Because neighbours move together, neighbouring hooks end up with similar colours, and the wall becomes <b>ordered</b>.</p>`,
        v: F.cells(
          [
            { v: "13", c: "amber", sub: "neighbour" },
            { v: "14", c: "teal", sub: "BMU" },
            { v: "15", c: "amber", sub: "neighbour" },
          ],
          { size: 70, says: "Hook 14 is the BMU; hooks 13 and 15 are its neighbours and move with it." },
        ),
      },
      {
        t: "The whole recipe",
        b: `<p><b>1.</b> Start every hook with <b>small random weights</b> and choose a <b>large neighbourhood</b>. <b>2.</b> Pick a <b>random input</b> from the data. <b>3.</b> Work out every node's <b>distance</b> to it. <b>4.</b> Find the closest node, the <b>BMU</b>. <b>5.</b> Move the BMU and its neighbours a step <b>towards the input</b>. <b>6.</b> Go back to step 2 until the map <b>converges</b>.</p><details class="math-more"><summary>Show the maths</summary><p>For each node $j$ in the BMU's neighbourhood and each feature $i$:</p>$$w_{ij}(t+1) = w_{ij}(t) + \\eta(t)\\,\\big(x_i(t) - w_{ij}(t)\\big)$$<p>With $\\eta = 0.5$, a weight of 0.2 and an input of 0.8 becomes $0.2 + 0.5 \\times 0.6 = 0.5$: halfway there.</p></details>`,
        v: F.flow([
          "Small random weights",
          "Pick a random input",
          { t: "Find the BMU", c: "teal" },
          { t: "Move BMU and neighbours", c: "amber" },
          "Repeat until it settles",
        ]),
        c: C(
          "In step 5, which hooks move towards the new paint? | The BMU and the hooks in its neighbourhood | Every hook on the wall by the same amount | Only the hooks that lost the contest | Co-operation means the BMU's neighbourhood moves with it; hooks far away are left alone.",
        ),
      },
      {
        t: "Big moves first, small moves later",
        b: `<p>Arranging furniture, you first shove the sofa across the room, then nudge it a few centimetres.</p><p>A SOM does the same. The <b>learning rate</b> η <b>decreases over time</b>: large changes early, smaller ones later. The <b>neighbourhood size</b> starts <b>large</b> and <b>shrinks</b> too, so early paints reshape big patches of the wall and late paints only polish single hooks.</p>`,
        v: F.plot(
          [
            { f: (t) => 0.05 + 0.55 * (1 - t), c: "blue", label: "learning rate" },
            { f: (t) => (0.5 + 3 * (1 - t)) / 6, c: "amber", dash: true, label: "neighbourhood (scaled)" },
          ],
          { x: [0, 1], y: [0, 0.7], xl: "training time", yl: "size", w: 420, h: 200 },
        ),
      },
      {
        t: "Watch the wall sort itself",
        b: `<p>Try it. Every hook starts a dull grey. Hang paints one at a time, then train to the end, and watch reds gather near oranges and blues near purples.</p><p>Then switch to <b>Winner only</b>. With no co-operation, a few hooks become bright and the rest stay grey: competition alone finds winners, but only co-operation builds a <b>map</b>.</p>`,
        v: (b, life) => wallDemo(b, life, { title: "Train the paint wall" }),
        c: C(
          "Late in training, a new paint arrives. Compared with early on, how much does the wall change? | Much less: η and the neighbourhood have shrunk | Much more: the map has more to learn by then | Exactly the same: every step is identical | Both the learning rate and the neighbourhood shrink over time, so late steps only fine-tune a few hooks.",
        ),
      },
    ],
    guide: [
      "Press <b>Hang 1 paint</b> a few times and watch the teal winner and the amber neighbours.",
      "Press <b>Train to the end</b> and look at the colour bands.",
      "Switch to <b>Winner only</b> and train again, then answer the question.",
    ],
  };

  // ---------- 19.5 unfolding, knots and uses (demo) ----------
  N.register({
    id: "l19-unfold",
    lecture: 19,
    order: 5,
    num: "19.5",
    title: "Unfolding, knots and uses",
    blurb: "Watch a map unfold over a square, see how a bad start ties a knot, and where SOMs earn their keep.",
    render(root, life) {
      root.appendChild(
        header(
          this,
          "A 5 by 5 map learns points spread over a square. Each node is drawn at its weights; lines join map neighbours.",
        ),
      );
      unfoldDemo(root, life);
      root.appendChild(
        pr(
          "l19-unfold-1",
          "Choose <b>Bad start</b> and run 160 steps or more. What happens to the net? | It stays knotted, with folded squares | It unfolds just like the good start | It shrinks back to a single point | A twisted start plus a neighbourhood that collapses too fast leaves a knot that is hard to untwist.",
        ),
      );
      root.appendChild(
        takeaways(
          [
            "Repeated <b>competition and co-operation</b> adapt the map's topology to the shape of the input data.",
            "A bad <b>initialisation</b>, or a learning rate or neighbourhood that collapses too fast, can leave a <b>knot</b>.",
            "Better starts: data-range-aware random, <b>principal component</b>, <b>sample-based</b>, or <b>k-means</b> pre-training.",
          ],
          "Start sensibly, shrink slowly, and the map lies flat.",
        ),
      );
    },
  });

  L["l19-unfold"] = {
    sum: "With repeated competition and co-operation the map's topology adapts to the input distribution; a 100-node SOM trained on uniform points in [−1, 1]² unfolds over 10, 20, 40, 80 and 160 steps. Bad initialisation, or a learning rate or radius that collapses too quickly, can leave a knot; better starts are data-range-aware random, principal component, sample-based or k-means initialisation. Uses: visualisation, pattern recognition, speech analysis, industrial and medical diagnostics, data mining, and visualising many-objective solution sets.",
    steps: [
      {
        t: "The map spreads like a net",
        b: `<p>Throw a crumpled fishing net into a pool and it slowly spreads out to fill the water.</p><p>A SOM's map does the same in data space. Its nodes start bunched together; with repeated cycles of <b>competition and co-operation</b>, the map's <b>topology adapts to the input distribution</b>. In the lecture, a map of <b>100 nodes</b> trained on points spread evenly over a square unfolds over <b>10, 20, 40, 80 and 160</b> steps, one training point per step.</p>`,
        v: (b, life) => unfoldDemo(b, life, { title: "Unfold a 5 by 5 map" }),
      },
      {
        t: "When the net ties a knot",
        b: `<p>If the net goes into the water twisted, it can stay twisted.</p><p>A SOM <b>can unfold badly if badly initialised</b>. A learning rate or neighbourhood that <b>collapses too quickly</b> makes it worse: by the time the twist shows, the neighbourhood is too small to pull it straight. The map then shows a <b>knot</b>, which is <b>difficult to untwist</b>. Try <b>Bad start</b> in the demo.</p>`,
        v: F.compare(
          { title: "Good start", c: "teal", body: "Small random weights, slow shrink: the net lies flat." },
          { title: "Bad start", c: "amber", body: "Twisted weights, fast shrink: a knot stays." },
        ),
        c: C(
          "Why does a neighbourhood that shrinks too fast make knots more likely? | Late on, it is too small to pull a twisted region straight | A small neighbourhood makes every node win more often | Shrinking resets the weights to random values | Only a wide neighbourhood moves large patches of the map together; once it is tiny, a twist cannot be undone.",
        ),
      },
      {
        t: "Better ways to start",
        b: `<p>A good start saves a lot of untangling. The lecture lists four:</p><p><b>Random initialisation with data-range awareness</b> (random, but inside the range of the data). <b>Principal component initialisation</b> (lay the map flat along the directions where the data spreads most). <b>Sample-based initialisation</b> (copy real data points into the nodes). <b>Pre-training</b>, for example with <b>k-means</b>, to give first estimates of the weights.</p>`,
        v: F.cells(["data-range random", "principal components", "sample-based", "k-means pre-training"], {
          size: 90,
          says: "Four better initialisations: data-range random, principal components, sample-based, k-means pre-training.",
        }),
      },
      {
        t: "Where SOMs earn their keep",
        b: `<p>SOMs are used for <b>data visualisation</b>, <b>pattern recognition</b>, <b>speech analysis</b>, <b>industrial and medical diagnostics</b> and <b>data mining</b>.</p><p>One use links back to Lectures 13 to 15: <b>visualising many-objective solutions</b>. Five objectives cannot be plotted, so a SOM <b>clusters the solutions</b> and each map node is <b>coloured by the objective</b> its closest solutions optimise best. More broadly, neural networks show brain-like traits such as <b>generalisation</b> and <b>graceful degradation</b>.</p>`,
        v: F.flow([
          { t: "5-objective solutions", s: "impossible to plot directly" },
          { t: "SOM clusters them", c: "teal" },
          { t: "Colour each node", s: "by the objective it does best" },
        ]),
        c: C(
          "A team has hundreds of solutions with five objectives each. How can a SOM help? | Cluster them on a 2D map and colour nodes by best objective | Pick the single best solution for every objective | Turn the five objectives into one weighted sum | The SOM places similar solutions together on a small map, which can then be coloured to show the trade-offs.",
        ),
      },
    ],
    guide: [
      "With <b>Good start</b>, press <b>10 steps</b> a few times and watch the net spread.",
      "Switch to <b>Bad start</b>, press <b>40 steps</b> several times and watch the folded squares.",
      "Answer the question after the demo.",
    ],
  };
})();
