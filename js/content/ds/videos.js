/* Recap videos for Data Science lectures: one node after each lecture's boss quiz.
   Each is a one-step lesson that plays videos/out/ds-N.mp4 (made from videos/ds-N.html, see videos/README.md).
   Same rules as the Nature-Inspired and Algorithms recaps (js/content/nic/videos.js): a bonus (m.video) that never counts
   towards finishing a lecture or a course, and watching it keeps the streak alive and pays the review amount (5 XP).
   A lecture is added to VIDEOS once its mp4 and poster exist in videos/out/: {n, blurb, chapters: [scene titles]}.
   Chapters come from the built page: VPREFIX=ds node <scratchpad>/titles.mjs N, or VID.scenes titles of videos/ds-N.html. */
(function () {
  const N = NIC;
  const L = N.LESSONS;

  const VIDEOS = [
    {
      n: 1,
      blurb:
        "Lecture 1 in pictures: why one server is not enough, and what makes a system reliable, scalable and maintainable.",
      chapters: [
        "One server can't keep up or stay up",
        "Copies drift apart: consistent or available?",
        "Four building blocks behind most data apps",
        "Faults are normal, failures are not",
        "One fault can bring everything down",
        "Judge speed by the spread, not the average",
        "Do the work on write or on read?",
        "Scale up or scale out?",
        "Maintainable: easy to run, understand and change",
      ],
    },
    {
      n: 2,
      blurb:
        "Lecture 2 in pictures: one profile stored as tables or as a document, links as data, and the four kinds of NoSQL.",
      chapters: [
        "One profile page, two ways to store it",
        "A company renames, who has to change?",
        "Changing the shape of your data",
        "One document, one read: good and bad",
        "When the links are the data",
        "Friends of friends: joins or edges?",
        "Four kinds of NoSQL, one recipe",
        "Pick the family by the question",
      ],
    },
    {
      n: 3,
      blurb:
        "Lecture 3 in pictures: a log you append to, a hash index, segments and compaction, sorted segments that merge, a sparse index and the memtable.",
      chapters: [
        "A database stores data and finds it again",
        "The simplest database is a file you append to",
        "Appending is cheap, finding means scanning",
        "A map in memory jumps straight to a key",
        "Cut the log into segments, then compact them",
        "Keys must fit in memory, and ranges are slow",
        "Sorted segments merge like merge sort",
        "Sorted keys need only a sparse index",
        "Writes land in memory, then reach disk sorted",
      ],
    },
    {
      n: 4,
      blurb:
        "Lecture 4 in pictures: scaling up or out, copies on every node, one leader and its log, sync or async, a new follower, failover, split brain and stale reads.",
      chapters: [
        "One machine hits a ceiling, and can die",
        "Replication keeps a full copy on every node",
        "Writes go to the leader, the log carries them on",
        "Wait for the followers, or answer at once?",
        "A new follower joins with a snapshot",
        "The leader crashes: promote the freshest copy",
        "A cut-off leader that still thinks it leads",
        "Your own post must not vanish",
        "Time must not run backwards",
      ],
    },
    {
      n: 5,
      blurb:
        "Lecture 5 in pictures: splitting data into partitions, key ranges and the timestamp trap, hashing, secondary indexes, and rebalancing.",
      chapters: [
        "Copies do not fit, so split the data",
        "Each partition owns a range of keys",
        "Keyed by time, every write hits one node",
        "Hash the key, spread the load",
        "Hashing scatters range queries",
        "Search by colour: ask every partition",
        "Split the index by term: one read, wider writes",
        "A new node joins: move as little as you can",
        "Big partitions split, small ones merge",
      ],
    },
    {
      n: 6,
      blurb:
        "Lecture 6 in pictures: how distributed systems fail, the CAP choice, ACID, eventual consistency, linearizability and two-phase commit.",
      chapters: [
        "Distributed systems fail in four ways",
        "A cut network forces a choice",
        "A transaction is all or nothing",
        "Isolation keeps payments apart",
        "Replicas disagree, then converge",
        "Linearizable: act like one copy",
        "One copy of the truth costs waiting",
        "Many nodes must agree on one answer",
        "Ask first, then decide once",
      ],
    },
    {
      n: 7,
      blurb:
        "Lecture 7 in pictures: why Paxos needs only a majority, the three roles, proposal numbers, the two phases, collisions and a log of rounds.",
      chapters: [
        "Two-phase commit needs everyone",
        "Proposers suggest, acceptors decide",
        "Every proposal has a bigger number",
        "A majority is enough",
        "Prepare, then promise",
        "Accept, then tell the learners",
        "The bigger number wins",
        "A chosen value is never changed",
        "One Paxos round per log entry",
      ],
    },
    {
      n: 8,
      blurb: "Lecture 8 in pictures: from batch jobs to event streams, and how brokers deliver messages safely.",
      chapters: [
        "A batch job needs an end",
        "Smaller windows, shorter waits",
        "An event records what happened",
        "Don't poll: push each event",
        "Drop, buffer or push back",
        "Memory forgets, disk remembers",
        "A broker holds the messages",
        "Share the work, or send to all",
        "No ack? Deliver it again",
      ],
    },
    {
      n: 9,
      blurb:
        "Lecture 9 in pictures: gradient descent, full and mini batches, and learning online as the world changes.",
      chapters: [
        "Every guess has a cost",
        "Step downhill, against the slope",
        "The learning rate sets the step size",
        "Full batch: all the data, one update",
        "The world changes, the model does not",
        "Retraining on everything gets heavy",
        "Smaller batches: more, noisier steps",
        "Learn from each record, then let it go",
        "The learning rate sets how fast it adapts",
        "Three shifts that make a model decay",
      ],
    },
    {
      n: 10,
      blurb: "Lecture 10 in pictures: kinds of concept drift, and how ADWIN, DDM and EDDM spot it in the error stream.",
      chapters: [
        "Same shoppers, a new rule",
        "Abrupt, gradual, recurring",
        "Trained once, soon out of date",
        "Read the errors through a window",
        "A window that grows, then is cut",
        "Cut where the two parts disagree",
        "The error rate and its spread",
        "Warning first, then change",
        "Watch the gaps between errors",
      ],
    },
    {
      n: 11,
      blurb:
        "Lecture 11 in pictures: communication patterns, distributed gradient descent, and k-means with MapReduce.",
      chapters: [
        "Who starts the talk, and who gets the data",
        "Sum onto one machine, or onto all of them",
        "A machine that waits is a machine wasted",
        "Keep computing while you send",
        "Split the minibatch, all-reduce the gradients",
        "Workers sit idle during the all-reduce",
        "Assign to the nearest, move to the mean",
        "Each mapper finds the nearest centre",
        "Send sums and counts, not every point",
        "Add up, move the centres, test, repeat",
      ],
    },
    {
      n: 12,
      blurb:
        "Lecture 12 in pictures: why code breaks on other machines, virtual machines, containers, Docker images and Kubernetes.",
      chapters: [
        "It works on my machine",
        "Drift on the road to production",
        "Virtual machines and the hypervisor",
        "Emulation or virtualisation",
        "Snapshots",
        "Containers share one kernel",
        "Docker: namespaces and cgroups",
        "Images, layers and the Dockerfile",
        "Kubernetes keeps the desired state",
      ],
    },
    {
      n: 13,
      blurb:
        "Lecture 13 in pictures: levels of parallelism, threads and shared memory, OpenMP fork and join, and MPI messages.",
      chapters: [
        "Levels of parallelism",
        "Processes or threads",
        "SISD, SIMD and MIMD",
        "Threads share memory",
        "Splitting the receipts",
        "OpenMP: fork and join",
        "Sequential parts stay the same",
        "Distributed memory and MPI messages",
        "Communicators and ranks",
      ],
    },
    {
      n: 14,
      blurb:
        "Lecture 14 in pictures: tensors and their shapes, sparse data, and storing it as keys, coordinates, CSR or CSC.",
      chapters: [
        "Scalars, vectors, matrices, tensors",
        "The shapes of real data",
        "Sparse or dense",
        "Real data is full of gaps",
        "Dictionary of keys and coordinate list",
        "Compressed sparse row",
        "Reading a row back",
        "Compressed sparse column",
        "CSR or CSC?",
      ],
    },
    {
      n: 15,
      blurb:
        "Lecture 15 in pictures: what makes a cluster fast, FLOPS, Moore's and Amdahl's laws, and sharing the machine with Slurm.",
      chapters: [
        "What makes a system fast",
        "FLOPS and the ladder",
        "The network matters",
        "Moore's law and its limits",
        "Amdahl's law",
        "The speedup ceiling",
        "Resource managers and queues",
        "Slurm partitions and priority",
        "Four Slurm commands",
      ],
    },
    {
      n: 16,
      blurb:
        "Lecture 16 in pictures: why AI needs special chips, co-design flows, partitioning, profiling and the software stack.",
      chapters: [
        "Why one chip can't do it all",
        "What co-design means",
        "Dense, sparse and the edge",
        "Chips for cars and data centres",
        "Bottom-up, top-down, co-design",
        "Partitioning and design tools",
        "Profile and the cost of copies",
        "The right chip and the software stack",
        "Measure and iterate",
      ],
    },
    {
      n: 17,
      blurb:
        "Lecture 17 in pictures: kinds of scale, training work C ≈ 6ND, moving bottlenecks, and why energy is not carbon.",
      chapters: [
        "Three kinds of scale",
        "From prompt to answer",
        "Training and inference",
        "Counting the training work",
        "Better data, the right size",
        "The bottleneck moves",
        "Energy is not carbon",
        "Measure the whole system",
      ],
    },
  ];

  // videos that have the voice-over, with their length in whole minutes; the others are still the silent versions
  const NARRATED = {
    1: 5,
    2: 4,
    3: 4,
    4: 4,
    5: 3,
    6: 4,
    7: 4,
    8: 4,
    9: 5,
    10: 5,
    11: 5,
    12: 4,
    13: 4,
    14: 4,
    15: 5,
    16: 4,
    17: 4,
  };

  VIDEOS.forEach(({ n, blurb, chapters }) => {
    const mins = NARRATED[n] || 2,
      voiced = !!NARRATED[n];
    const id = `ds${n}-video`,
      src = `videos/out/ds-${n}.mp4`,
      poster = `videos/out/ds-${n}-poster.png`;
    N.register({
      id,
      subject: "ds",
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
