/* Recap videos for Nature-Inspired lectures 1 to 8 and 11 to 20: one node after each lecture's boss quiz.
   Each is a one-step lesson that plays videos/out/lecture-N.mp4 (made from videos/lecture-N.html, see videos/README.md).
   A video is a bonus (m.video): it never counts towards finishing a lecture or a course, and watching it keeps the
   streak alive and pays the review amount (5 XP) without adding to lesson counts. */
(function () {
  const N = NIC;
  const L = N.LESSONS;

  const VIDEOS = [
    {
      n: 1,
      blurb: "Lecture 1 in pictures: why copying nature works, and the ingredients every EA needs.",
      chapters: [
        "Copy nature's problem solvers",
        "Trial and error, keep what works",
        "Random guessing vs keep-if-better",
        "One climber gets stuck. Many climbers don't.",
        "Fitter parents are likelier, not certain",
        "Mutate, and mix two parents",
        "One generation: score, select, vary, replace",
        "If you can score it, you can evolve it",
      ],
    },
    {
      n: 2,
      blurb: "Lecture 2 in pictures: fitness, easy against hard problems, and the loop an EA repeats.",
      chapters: [
        "Every solution gets a fitness score",
        "Every extra item doubles the work",
        "An exponential always wins in the end",
        "Prim: always take the cheapest new cable",
        "Add one rule and greedy gets stuck",
        "A quick method, or a slow better one",
        "Select parents, then vary them",
        "Update: who stays in the population?",
      ],
    },
    {
      n: 3,
      blurb: "Lecture 3 in pictures: tours, landscapes, hillclimbing and why a whole team of searchers helps.",
      chapters: [
        "Every EA runs the same loop",
        "A tour is a string, its length is the score",
        "Too many tours to check them all",
        "Keep a small change if it is no worse",
        "Draw every solution as a landscape",
        "Four shapes of landscape, only one is easy",
        "Neighbours are one move away",
        "Escape by sometimes stepping downhill",
        "Send a whole team up the hills",
      ],
    },
    {
      n: 4,
      blurb: "Lecture 4 in pictures: replacement, selection pressure, the three selection methods and the operators.",
      chapters: [
        "Replace everyone, or just a few",
        "A child needs a slot: who gets replaced?",
        "Selection pressure: too weak or too strong",
        "Roulette: slices sized by fitness",
        "Rank selection ignores the raw numbers",
        "Tournament: draw t, the best wins",
        "Mutation must fit the encoding",
        "Crossover mixes two parents' genes",
        "Put it together: evolve a picture",
      ],
    },
    {
      n: 5,
      blurb: "Lecture 5 in pictures: write solutions so mutation and crossover keep them valid.",
      chapters: [
        "A solution is written as a string of genes",
        "Random mutation can break a tour",
        "Swap mutation keeps it valid",
        "Crossover can break a tour too",
        "Repair: swap the repeat for the missing city",
        "Direct: the genes are the answer",
        "Indirect: the genes are instructions",
        "Not every bit is equal",
      ],
    },
    {
      n: 6,
      blurb: "Lecture 6 in pictures: programs as trees, evolved by cutting and pasting subtrees.",
      chapters: [
        "Tell it what to do, not how",
        "A program is a tree",
        "Random programs from two sets of parts",
        "Fitness: run the program and measure its error",
        "Mutation: swap in a new subtree",
        "Crossover: swap subtrees between two parents",
        "Evolve a formula: find x² + x + 1",
        "Five choices before you run",
      ],
    },
    {
      n: 7,
      blurb: "Lecture 7 in pictures: simple ants, a clever colony, and how pheromone trails find the short route.",
      chapters: [
        "Simple ants, clever colony",
        "Many weak votes make a strong one",
        "Two equal bridges, one winner",
        "The short bridge gets pheromone first",
        "Ants talk through the ground",
        "Trails build up and fade away",
        "Pick the next town by trail and distance",
        "Evaporate first, then deposit",
        "Send many ants: the short tour wins",
      ],
    },
    {
      n: 8,
      blurb:
        "Lecture 8 in pictures: the Ant System step by step, from choosing a road to evaporating and depositing trail.",
      chapters: [
        "Ants build tours, then the trails learn",
        "One ant builds a whole tour",
        "Score every road: trail times closeness",
        "Then a random draw picks the road",
        "Two dials set what the ants trust",
        "Evaporate, then deposit",
        "Good trails snowball",
        "Who gets to add trail?",
        "Any problem drawn as a path",
      ],
    },
    {
      n: 11,
      blurb: "Lecture 11 in pictures: three local rules make a flock, and every boid is a tiny agent.",
      chapters: [
        "Many birds, one flock, and no leader",
        "Not too close, not too far",
        "A boid only senses its neighbours",
        "Separation: don't crowd",
        "Alignment: match your neighbours",
        "Cohesion: stay with the group",
        "Three rules together make a flock",
        "Burst apart, then join up",
        "A boid is a tiny agent",
        "Many agents: keep it local",
      ],
    },
    {
      n: 12,
      blurb:
        "Lecture 12 in pictures: particles pulled by their own best and the swarm's best until the swarm finds the food.",
      chapters: [
        "Each dot is a guess on a scent map",
        "New position = position + velocity",
        "Three arrows make the new velocity",
        "The same sum, in one dimension",
        "Fresh dice each step: no two steps the same",
        "Every particle, every step: the swarm finds the food",
        "Four rules decide when the search ends",
        "For bits, velocity becomes a chance",
      ],
    },
    {
      n: 13,
      blurb: "Lectures 13 and 14 in pictures: trade-offs, Pareto dominance, sorting into fronts and the NSGA-II loop.",
      chapters: [
        "Two goals that pull against each other",
        "Every layout becomes a point",
        "When one layout beats another",
        "The layouts that nobody beats",
        "Peel the fronts like an onion",
        "Prefer points with room around them",
        "Merge, sort, keep the best",
      ],
    },
    {
      n: 15,
      blurb:
        "Lecture 15 in pictures: personal bests, the archive of non-dominated solutions, pruning it, and choosing leaders.",
      chapters: [
        "No single best",
        "Personal best",
        "The archive",
        "Pruning",
        "Leaders",
        "A MOPSO run",
        "Many objectives",
      ],
    },
    {
      n: 16,
      blurb:
        "Lecture 16 in pictures: from single neurons and logic gates to hidden layers, graceful degradation and evolved weights.",
      chapters: [
        "Easy for whom?",
        "The brain's design",
        "Rules or learning",
        "One neuron, three gates",
        "The XOR problem",
        "A hidden layer",
        "Graceful degradation",
        "Mossbrook's rain brain",
        "Evolving the weights",
      ],
    },
    {
      n: 17,
      blurb:
        "Lecture 17 in pictures: spike codes, the leaky neuron, STDP, surrogate slopes and evolving spiking networks.",
      chapters: [
        "A brain for a tiny robot",
        "Rate coding",
        "Timing and population coding",
        "The leaky neuron",
        "Spikes through a network",
        "STDP",
        "Where backprop gets stuck",
        "Surrogate slopes",
        "Evolving a spiking network",
      ],
    },
    {
      n: 18,
      blurb:
        "Lecture 18 in pictures: brain-shaped chips, event-driven computing, SpiNNaker, TrueNorth, NorthPole and the event camera.",
      chapters: [
        "Hoglet's von Neumann chip",
        "A chip made of neurons",
        "Parallel, collocated, scalable",
        "Event driven",
        "Jobs that look like networks",
        "SpiNNaker, TrueNorth, NorthPole",
        "Why not yet?",
        "The event camera",
        "Spiking heuristic units",
      ],
    },
    {
      n: 19,
      blurb:
        "Lecture 19 in pictures: unsupervised learning, the best matching unit, neighbours that move together and maps that unfold.",
      chapters: [
        "Paint tins with no names",
        "Many numbers in, a small map out",
        "How a SOM is wired",
        "Which hook is closest?",
        "Pull the neighbours along",
        "Big moves first, small moves later",
        "Unfolding and knots",
        "Better starts and uses",
      ],
    },
    {
      n: 20,
      blurb:
        "Lecture 20 in pictures: cells and neighbours, parallel rules, Wolfram's 256 rules, the Game of Life and cave levels.",
      chapters: [
        "A toy universe that builds itself",
        "Who counts as a neighbour?",
        "Everybody moves at once",
        "Eight patterns, 256 rules",
        "The Game of Life",
        "Local, parallel, the same everywhere",
        "Carve a cave with one rule",
      ],
    },
  ];

  // videos that have the voice-over, with their length in whole minutes; the others are still the silent versions
  const NARRATED = {
    1: 4,
    2: 4,
    3: 4,
    4: 4,
    5: 3,
    6: 3,
    7: 4,
    8: 4,
    11: 4,
    12: 4,
    13: 4,
    15: 4,
    16: 5,
    17: 4,
    18: 5,
    19: 4,
    20: 4,
  };

  VIDEOS.forEach(({ n, blurb, chapters }) => {
    const mins = NARRATED[n] || 2,
      voiced = !!NARRATED[n];
    const id = `l${n}-video`,
      src = `videos/out/lecture-${n}.mp4`,
      poster = `videos/out/lecture-${n}-poster.png`;
    N.register({
      id,
      subject: "nic",
      lecture: n,
      order: 100, // after the boss quiz (99)
      num: `${n}.V`,
      title: `Lecture ${n} recap video`,
      blurb,
      video: { src, poster, mins, chapters },
      render() {}, // nothing to try: the video is the lesson's one step
    });
    L[id] = {
      sum: blurb,
      steps: [
        {
          t: `Lecture ${n} in ${voiced ? `about ${mins} minutes` : "two minutes"}`,
          b: `<p>${voiced ? "A voice tells it, and the captions follow along: turn the sound on or just read." : "No sound: the pictures and captions tell it."} Pause or scrub any time.</p>
            <details class="pl-chapters"><summary>Chapters</summary><ol>${chapters.map((c) => `<li>${c}</li>`).join("")}</ol></details>`,
          v(box, life) {
            N.videoPlayer(box, {
              src: N.asset(src),
              poster: N.asset(poster),
              label: `Lecture ${n} recap video, about ${voiced ? mins : "two"} minutes, ${voiced ? "with voice-over" : "no sound"}`,
              caption: `${voiced ? "Narrated" : "Silent"} explainer for lecture ${n}. <a href="${N.asset(src)}" target="_blank" rel="noopener">Open the file</a>`,
              life,
            });
          },
        },
      ],
    };
  });
})();
