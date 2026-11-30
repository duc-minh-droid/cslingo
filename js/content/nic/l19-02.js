/* l19-02: Lecture 19 lessons 19.1 to 19.3: learning with no answer key, how a SOM is wired, and finding the winning node. Figures come from l19-01.js (NIC.shared.nicL19). */
(function () {
  const N = NIC;
  const { takeaways, header } = N;
  const L = N.LESSONS,
    F = N.fig;
  const sh = NIC.shared.nicL19;
  const { C, superFig, archFig, winnerFig } = sh;

  // ---------- 19.1 no answer key (no demo) ----------
  N.register({
    id: "l19-unsup",
    lecture: 19,
    order: 1,
    num: "19.1",
    title: "Learning with no answer key",
    blurb: "Wren's paint shop has hundreds of paints and no labels. A self-organising map finds the order by itself.",
    render(root) {
      root.appendChild(header(this, "Unsupervised learning and what a self-organising map is for."));
      root.appendChild(
        takeaways(
          [
            "<b>Supervised</b> learning gets inputs and targets; <b>unsupervised</b> learning gets inputs only and finds regularities.",
            "A <b>self-organising map</b> (SOM) maps points from a high-dimensional space onto a small, low-dimensional grid and keeps neighbours together.",
            "The map emerges from local <b>competition</b> and <b>co-operation</b>; no activation functions, no backpropagation.",
          ],
          "A SOM squashes many numbers onto a small map and keeps similar things side by side.",
        ),
      );
    },
  });

  L["l19-unsup"] = {
    sum: "Supervised learning fits a function to examples with targets; unsupervised learning finds regularities in inputs alone. A self-organising map learns to map high-dimensional points onto a low-dimensional discrete grid that preserves topology, for visualisation and finding regularities. The order emerges from competition and co-operation; it is unlike an MLP (no activation functions, no weighted sums, no backpropagation).",
    steps: [
      {
        t: "A shop full of unlabelled paint",
        b: `<p>Wren runs a paint shop. Hundreds of tins arrive with no names, only three numbers on each lid: how much <b>red</b>, <b>green</b> and <b>blue</b> is in the mix.</p><p>Nobody tells Wren which paints belong together. Still, Wren wants a wall of hooks where <b>similar paints hang side by side</b>, so customers can browse from reds to oranges to yellows. That is exactly the job of this lecture's tool.</p>`,
        v: F.cells(
          ["0.9 0.2 0.1", "0.2 0.4 0.9", "0.9 0.8 0.2", "0.3 0.8 0.3"].map((v, i) => ({
            v,
            c: ["rose", "blue", "amber", "teal"][i],
          })),
          { size: 90, says: "Four tins, each described only by three numbers: red, green and blue." },
        ),
      },
      {
        t: "Teacher or no teacher",
        b: `<p>Learning with a teacher is like flashcards with answers on the back. That is <b>supervised learning</b>: you get <b>inputs and targets</b> and find a function that fits the examples.</p><p>Wren has no answers on the back. That is <b>unsupervised learning</b>: <b>inputs only, no targets</b>, and the job is to find <b>regularities</b> in them, such as groups of similar paints.</p>`,
        v: superFig(),
        c: C(
          "Wren's tins come with colour numbers but no names or groups. Which kind of learning fits? | Unsupervised, since there are no targets | Supervised, since each tin has numbers | Supervised, as long as the shop is big enough | With inputs but no targets, the only job left is to find regularities: unsupervised learning.",
        ),
      },
      {
        t: "A map that keeps neighbours together",
        b: `<p>A world map squashes a round planet onto flat paper, yet towns that are close in real life stay close on the paper.</p><p>A <b>self-organising map</b> (SOM) does that for data. It maps points from a <b>high-dimensional space</b> onto a <b>low-dimensional, discrete</b> grid while keeping the <b>topology</b>: similar inputs land on nearby map nodes. People use it for <b>visualisation</b> and for <b>discovering regularities</b> in data.</p>`,
        v: F.flow([
          { t: "Many numbers per item", s: "red, green, blue… or 39 indicators" },
          { t: "Self-organising map", c: "teal" },
          { t: "A small 2D grid", s: "similar items side by side" },
        ]),
      },
      {
        t: "Organised from the inside",
        b: `<p>Nobody arranges a flock of starlings; the shape comes from each bird reacting to its neighbours.</p><p>A SOM is <b>self-organised</b> in the same way: the map <b>emerges from local interactions</b>, <b>competition</b> and <b>co-operation</b> between nodes. The brain does something similar, settling into areas for language, vision and so on. But a SOM is <b>very different from an MLP</b>: no activation functions, no weighted sums of inputs, no backpropagation.</p>`,
        v: F.compare(
          {
            title: "MLP (Lecture 16)",
            c: "blue",
            body: "Weighted sums, activation functions, trained by backpropagation.",
          },
          { title: "SOM", c: "teal", body: "Nodes compete for each input, then co-operate with neighbours." },
        ),
        c: C(
          "Which of these does a SOM <b>not</b> use? | Backpropagation of errors | Competition between nodes | Co-operation between neighbouring nodes | A SOM learns by competition and co-operation. It has no activation functions, no linear combination of inputs and no backpropagation.",
        ),
      },
    ],
  };

  // ---------- 19.2 how a SOM is wired (no demo) ----------
  N.register({
    id: "l19-wiring",
    lecture: 19,
    order: 2,
    num: "19.2",
    title: "One input per feature, one wall of hooks",
    blurb: "What a SOM assumes about the data, a real map of countries, and how the nodes are wired.",
    render(root) {
      root.appendChild(header(this, "Working assumptions, an example and the SOM architecture."));
      root.appendChild(
        takeaways(
          [
            "Assumption: items in the same cluster <b>share common features</b>, which the SOM can pick out and order on a small grid.",
            "There is one <b>input node per feature</b>; every input connects to <b>every map node</b> through a weighted edge.",
            "So each map node holds a <b>weight vector</b>: a point in the same space as the data.",
          ],
          "Every hook on the wall carries its own colour: its weights.",
        ),
      );
    },
  });

  L["l19-wiring"] = {
    sum: "A SOM assumes that inputs from the same cluster share features, that it can find those features across many points, and that it can order the inputs on a given low-dimensional structure. Example: 200+ countries described by 39 quality-of-life indicators mapped onto a 2D grid, which showed a rich-to-poor order and clusters. Architecture: one input node per feature, each connected to every map node by a weighted edge.",
    steps: [
      {
        t: "What a SOM takes for granted",
        b: `<p>Before sorting socks you assume that matching socks look alike. A SOM makes the same kind of bet.</p><p>It assumes that inputs in the <b>same class or cluster share common features</b>, that it can <b>identify those features</b> across many data points, and that it can <b>order the inputs</b> sensibly on a given low-dimensional structure, such as Wren's wall. There is no target signal, so these assumptions are all it has.</p>`,
        v: F.flow([
          "Similar items share features",
          "SOM spots the features",
          { t: "Orders them on a grid", c: "teal" },
        ]),
      },
      {
        t: "A map of the world's countries",
        b: `<p>A real example: more than <b>200 countries</b>, each described by <b>39 indicators</b> of quality of life. That is a 39-dimensional point per country, far too many numbers to picture.</p><p>A SOM laid them out on a <b>2D map</b>. A <b>poverty order</b> appeared by itself, rich on the left to poor on the right, with <b>clusters</b> of similar countries sharing a spot. Nobody told it what "rich" or "poor" meant.</p>`,
        v: F.flow([
          { t: "200+ countries", s: "39 numbers each" },
          { t: "SOM", c: "teal" },
          { t: "2D map", s: "rich → poor, with clusters" },
        ]),
        c: C(
          "Nobody labelled the countries as rich or poor. Where did the left-to-right poverty order come from? | The SOM found it in the 39 indicators by itself | The researchers typed a target for every country | It was copied from an earlier supervised model | This is unsupervised learning: the order emerged from the regularities in the data.",
        ),
      },
      {
        t: "Wiring: one input per feature",
        b: `<p>Wren's tins have three numbers, so the SOM has <b>three input nodes</b>: red, green and blue. In general there are <b>as many input nodes as features</b>.</p><p>The inputs are connected to a <b>map</b> of nodes, Wren's wall of hooks. <b>Every input is connected to every map node</b> by a <b>weighted edge</b>.</p>`,
        v: archFig(),
      },
      {
        t: "Each hook carries a colour",
        b: `<p>Here is the neat part. A map node has one weight per input, so its weights form a list of three numbers, just like a tin of paint.</p><p>So every hook <b>carries its own colour</b>: its <b>weight vector</b> is a point in the same space as the data. Training will move those points around until the wall is painted in a sensible order.</p><details class="math-more"><summary>Show the maths</summary><p>With $n$ input features, map node $j$ has weights $w_j = (w_{1j}, w_{2j}, \\dots, w_{nj})$, a point in the same $n$-dimensional space as each input $x = (x_1, \\dots, x_n)$.</p></details>`,
        v: F.cells(
          [
            { v: "0.8", c: "rose", sub: "red" },
            { v: "0.3", c: "teal", sub: "green" },
            { v: "0.2", c: "blue", sub: "blue" },
          ],
          { size: 60, says: "One hook's weights: 0.8 red, 0.3 green, 0.2 blue, a point in colour space." },
        ),
        c: C(
          "A SOM is trained on data with 39 features. How many weights does each map node have? | 39, one per input | 2, because the map is flat | 1, a single score per node | Every input connects to every map node, so each node has one weight per feature.",
        ),
      },
    ],
  };

  // ---------- 19.3 finding the winner (no demo) ----------
  N.register({
    id: "l19-winner",
    lecture: 19,
    order: 3,
    num: "19.3",
    title: "Which hook is closest?",
    blurb: "Competition: every node measures its distance to the new paint and the nearest one wins.",
    render(root) {
      root.appendChild(header(this, "The SOM as a function, Euclidean distance and the best matching unit."));
      root.appendChild(
        takeaways(
          [
            "Each input pattern is a point in a high-dimensional space; the SOM sends it to one map node.",
            "The nodes <b>compete</b>: the winner is the node whose weights are <b>closest</b> to the input (Euclidean distance).",
            "The winner is called the <b>best matching unit</b> (BMU).",
          ],
          "Nearest hook wins.",
        ),
      );
    },
  });

  L["l19-winner"] = {
    sum: "A SOM is a function from input points to map nodes, decided by competition. The winner, the best matching unit (BMU), is the node whose weight vector has the smallest Euclidean distance to the input. Learning then has three parts: present an input, find the BMU, update the BMU's neighbourhood.",
    steps: [
      {
        t: "A contest for every paint",
        b: `<p>When a new tin arrives, every hook on Wren's wall calls out "I look most like that!" Only one can be right.</p><p>That is the <b>competitive process</b>. Each input is a point in a high-dimensional space, and the SOM makes it <b>correspond to one node</b> of the output map. In that sense the SOM is a <b>function</b>: input in, map node out.</p>`,
        v: F.flow(["New paint", { t: "All hooks compete", c: "amber" }, { t: "One winner", c: "teal" }]),
      },
      {
        t: "Measure the distance",
        b: `<p>How do you tell which hook looks most like the paint? Compare the numbers. Red with red, green with green, blue with blue, and add up how far apart they are.</p><p>The SOM uses the <b>Euclidean distance</b>: the straight-line distance between the input and a node's weights. Small distance, similar colour. The hook with the <b>smallest distance</b> wins.</p><details class="math-more"><summary>Show the maths</summary><p>For input $x$ and node $j$ with weights $w_j$:</p>$$\\delta(x, w_j) = \\sqrt{\\sum_i (x_i - w_{ij})^2}$$<p>The winner is the $j$ with the smallest $\\delta$.</p></details>`,
        v: winnerFig(),
        c: C(
          "A deep red paint arrives. Hook A is pinkish red, hook B is green, hook C is blue. Which hook wins? | Hook A, its colour is closest | Hook B, since green is the middle number | Whichever hook has won least so far | The winner is simply the node whose weights are nearest the input; nothing else counts.",
        ),
      },
      {
        t: "The best matching unit",
        b: `<p>The winner has a name: the <b>best matching unit</b>, or <b>BMU</b>.</p><p>Every round of learning has three parts: <b>(1)</b> present an input, <b>(2)</b> find the BMU, <b>(3)</b> update the weights in the BMU's <b>neighbourhood</b>. Step 3 is the <b>co-operation</b> part, and it is what turns a pile of winners into an ordered map. That is the next lesson.</p>`,
        v: F.cycle(["Input a paint", { t: "Find the BMU", c: "teal" }, { t: "Update its neighbourhood", c: "amber" }], {
          center: "SOM learning",
        }),
      },
    ],
  };
})();
