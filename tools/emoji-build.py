"""Regenerate vendor/fluent-emoji.js from Microsoft Fluent Emoji (Flat), via the Iconify JSON package.

Usage:  python tools/emoji-build.py
To add an emoji: add  "<the emoji character(s)>": "<fluent-emoji-flat icon name>"  to MAP below and rerun.
Names: https://icon-sets.iconify.design/fluent-emoji-flat/  (e.g. "fire", "brain", "chart-increasing").
"""
import json, os, urllib.request

MAP = {
    "🧬": "dna", "🧠": "brain", "🐜": "ant", "💥": "collision", "📬": "open-mailbox-with-raised-flag",
    "🎩": "top-hat", "✂": "scissors", "✈": "airplane", "🔁": "repeat-button", "🐞": "lady-beetle",
    "💀": "skull", "🚐": "minibus", "🚚": "delivery-truck", "📈": "chart-increasing", "🤖": "robot",
    "🎯": "bullseye", "🐒": "monkey", "🦎": "lizard", "🚗": "automobile", "📡": "satellite-antenna",
    "📅": "calendar", "💧": "droplet", "🥾": "hiking-boot", "🔥": "fire", "🧊": "ice", "⚠": "warning",
    "🇬🇧": "crown", "🇺🇸": "statue-of-liberty",  # Fluent has no flags: London / New York stand-ins
}
# Topic icon for each lesson's path node (module id -> Fluent name). Add one when you add a module.
TOPICS = {
    "l1-what": "seedling", "l1-monkey": "monkey", "l1-ingredients": "test-tube", "l1-apps": "rocket",
    "l2-generic": "dna", "l2-optim": "bullseye", "l2-complexity": "hourglass-not-done", "l2-mst": "evergreen-tree", "l2-approx": "straight-ruler",
    "l3-recipe": "memo", "l3-tsp": "world-map", "l3-hc": "mountain", "l3-landscape": "snow-capped-mountain", "l3-neighbourhood": "house-with-garden",
    "l3-local": "compass", "l3-population": "busts-in-silhouette",
    "l4-types": "counterclockwise-arrows-button", "l4-replacement": "recycling-symbol", "l4-pressure": "flexed-biceps", "l4-roulette": "slot-machine",
    "l4-rank": "sports-medal", "l4-tournament": "crossed-swords", "l4-mutation": "microbe", "l4-crossover": "handshake", "l4-lab": "alembic",
    "ds-why": "thinking-face", "ds-blocks": "brick", "ds-reliability": "shield", "ds-load": "high-voltage", "ds-twitter": "bird",
    "ds-scaling": "building-construction", "ds-maintain": "wrench",
    "ds-models": "card-file-box", "ds-schema": "puzzle-piece", "ds-graph": "spider-web", "ds-nosql": "package",
    "ds-ops": "control-knobs", "ds-querylab": "magnifying-glass-tilted-right", "ds-engine": "gear",
    "ds-log": "scroll", "ds-hashidx": "file-cabinet", "ds-sstable": "books",
    "a1-code": "link", "a3-lab": "bullseye", "a4-build": "electric-plug", "a5-code": "gem-stone", "a6-wire": "satellite-antenna", "a7-build": "deciduous-tree", "a10-code": "eyes", 
    "a8-chain": "chains", "a9-mix": "level-slider", "a2-watch": "world-map", "a2-code": "laptop",
    "a1-anatomy": "magnifying-glass-tilted-left", "a1-bigo": "stopwatch", "a1-surfer": "person-surfing", "a1-pagerank": "globe-with-meridians",
    "a2-dijkstra": "round-pushpin", "a2-astar": "glowing-star", "a2-routing": "satellite-antenna",
    "a3-lp": "chart-increasing", "a3-simplex": "triangular-ruler", "a3-bracket": "left-right-arrow", "a3-nm": "triangular-flag",
    "a4-cut": "scissors", "a4-mst": "deciduous-tree", "a5-orient": "compass", "a5-wrap": "wrapped-gift", "a5-graham": "pushpin",
    "a6-crc": "check-mark-button", "a6-hamming": "hammer", "a7-entropy": "game-die", "a7-huffman": "evergreen-tree", "a7-lzw": "books",
    "a8-hash": "locked", "a8-keys": "key", "a9-dft": "water-wave", "a9-fft": "butterfly", "a10-attn": "eyes",
    "l5-valid": "puzzle-piece", "l5-direct": "clipboard", "l5-indirect": "calendar", "l5-nozzle": "rocket", "l5-antenna": "satellite-antenna", "l6-idea": "robot", "l6-random": "game-die", "l6-vary": "scissors", "l6-regress": "chart-increasing", "l6-prep": "memo", "a5-convex": "pushpin", "a5-edge": "straight-ruler", "a5-race": "stopwatch", "a5-onion": "onion", "a5-uses": "compass", "a4-intro": "seedling", "a4-prim": "herb", "a4-kruskal": "scissors", "a4-proof": "balance-scale", "a4-cost": "stopwatch", "a4-edge": "link", "a4-tsp": "world-map", "a6-noise": "satellite-antenna", "a6-parity": "balance-scale", "a6-crcpoly": "input-numbers", "a6-distance": "straight-ruler", "a6-game": "game-die", "a6-matrix": "abacus", "a6-codes": "package", "a7-redundancy": "package", "a7-binary-entropy": "game-die", "a7-source-coding": "balance-scale", "a7-kl": "bullseye", "a7-huffman-worked": "deciduous-tree", "a7-huffman-algo": "stopwatch", "a7-lzw-decode": "open-book", "a7-gif": "framed-picture", "a7-rate-distortion": "control-knobs", "a8-cipher": "locked", "a8-owf": "puzzle-piece", "a8-rsa": "locked-with-key", "a8-bitcoin": "coin", "a8-pow": "hammer-and-pick", "a9-series": "musical-note", "a9-cft": "abacus", "a9-leak": "magnifying-glass-tilted-left", "a9-filter": "level-slider", "a9-fftcode": "stopwatch", "a9-2d": "framed-picture", "a10-tokens": "input-latin-letters", "a10-softmax": "bar-chart", "a10-qkv": "key", "a10-heads": "eyes", "a10-block": "brick", "a10-decoder": "speech-balloon", "a10-uses": "globe-with-meridians", "a10-recap": "books", "a2-graphs": "world-map", "a2-astar-hand": "pencil", "a2-admissible": "compass", "a2-weighted": "balance-scale", "a2-astar-code": "laptop", "a2-internet": "globe-with-meridians", "a2-linkstate": "satellite-antenna", "a2-bellman": "envelope", "a2-hierarchy": "building-construction", "a3-formulate": "memo", "a3-standard": "wrench", "a3-slack": "puzzle-piece", "a3-bakery": "bread", "a3-implement": "laptop", "a3-apps": "briefcase", "a3-convex": "chart-decreasing", "a3-bisect": "scissors", "a3-brent": "bullseye", "a3-nm-ops": "triangular-ruler", "a3-nm-stop": "chequered-flag",
    "l5-encsand": "puzzle-piece", "l5-genomelab": "dna", "l5-tourlab": "laptop", "l6-wtree": "evergreen-tree", "l6-wevolve": "dna", "l6-wcode": "abacus", "l7-swarm": "ant", "l7-bridge": "bridge-at-night", "l7-stig": "paw-prints", "l7-tsp": "world-map", "l7-wtrail": "test-tube", "l8-loop": "ant", "l8-transition": "game-die", "l8-update": "droplet", "l8-variants": "trophy", "l8-schedule": "printer", "l8-wlab": "test-tube", "l11-flock": "bird", "l11-boids": "control-knobs", "l11-behave": "collision", "l11-agents": "robot", "l11-mas": "busts-in-silhouette", "l11-wlab": "alembic", "l12-swarm": "bird", "l12-vectors": "level-slider", "l12-velocity": "rocket", "l12-settings": "control-knobs", "l12-binary": "input-numbers", "l12-wlab": "test-tube", "l13-pareto": "balance-scale", "l13-sorting": "onion", "l13-nsga": "dna", "l13-front": "chart-decreasing", "l13-crowding": "busts-in-silhouette", "l13-beyond": "magnifying-glass-tilted-left", "l13-wlab": "test-tube", "l15-archive": "card-file-box", "l15-bounded": "scissors", "l15-leaders": "crown", "l15-store": "package", "l15-prune": "straight-ruler", "l15-many": "compass", "l15-wlab": "test-tube",
    "ds4-scale": "desktop-computer", "ds4-leader": "crown", "ds4-sync": "stopwatch", "ds4-failover": "counterclockwise-arrows-button", "ds4-lag": "speech-balloon", "ds4-cluster": "joystick", "ds5-why": "package", "ds5-range": "books", "ds5-hash": "input-numbers", "ds5-index": "magnifying-glass-tilted-right", "ds5-rebalance": "balance-scale", "ds5-cluster": "control-knobs", "ds6-fail": "cloud-with-lightning", "ds6-acid": "test-tube", "ds6-linear": "straight-ruler", "ds6-cap": "hourglass-not-done", "ds6-consensus": "ballot-box-with-ballot", "ds6-lab": "microscope", "ds7-roles": "performing-arts", "ds7-rounds": "handshake", "ds7-quorum": "ballot-box-with-ballot", "ds7-accept": "check-mark-button", "ds7-log": "scroll", "ds7-lab": "classical-building", "ds8-streams": "water-wave", "ds8-brokers": "open-mailbox-with-raised-flag", "ds8-events": "memo", "ds8-middle": "package", "ds8-acks": "check-mark-button", "ds8-consumers": "busts-in-silhouette", "ds8-lab": "satellite-antenna", "ds9-descent": "chart-decreasing", "ds9-batches": "package", "ds9-online": "satellite-antenna", "ds9-epochs": "repeat-button", "ds9-mini": "puzzle-piece", "ds9-shifts": "counterclockwise-arrows-button", "ds9-lab": "delivery-truck", "ds10-drift": "chart-increasing", "ds10-kinds": "water-wave", "ds10-detect": "warning", "ds10-ddm": "stopwatch", "ds10-eddm": "magnifying-glass-tilted-right", "ds10-lab": "shield", "ds11-patterns": "link", "ds11-idle": "hourglass-not-done", "ds11-sgd": "gear", "ds11-cluster": "busts-in-silhouette", "ds11-kmeans": "puzzle-piece", "ds11-mapreduce": "control-knobs", "ds11-lab": "electric-plug",
    "ds14-orders": "package", "ds14-shapes": "framed-picture", "ds14-sparse": "ice", "ds14-keys": "key", "ds14-csr": "straight-ruler", "ds14-csc": "triangular-ruler", "ds14-lab": "seedling", "ds16-why": "desktop-computer", "ds16-ai": "robot", "ds16-flows": "counterclockwise-arrows-button", "ds16-partition": "balance-scale", "ds16-workload": "stopwatch", "ds16-stack": "package", "ds16-lab": "herb", "ds17-scale": "chart-increasing", "ds17-train": "books", "ds17-flops": "abacus", "ds17-data": "broom", "ds17-serve": "parrot", "ds17-green": "globe-showing-europe-africa", "ds17-lab": "rocket", "ds12-works": "laptop", "ds12-vm": "desktop-computer", "ds12-light": "package", "ds12-docker": "wrench", "ds12-images": "bread", "ds12-k8s": "control-knobs", "ds12-lab": "delivery-truck", "l16-brain": "brain", "l16-neuron": "high-voltage", "l16-mlp": "link", "l16-graceful": "shield", "l16-evolve": "dna", "l16-wlab": "test-tube", "ds15-hpc": "desktop-computer", "ds15-flops": "high-voltage", "ds15-moore": "chart-increasing", "ds15-amdahl": "hourglass-not-done", "ds15-resources": "classical-building", "ds15-slurm": "clipboard", "ds15-lab": "hammer-and-pick", "l17-why": "robot", "l17-codes": "stopwatch", "l17-neuron": "droplet", "l17-stdp": "link", "l17-surrogate": "mountain", "l17-evolve": "dna", "l17-wlab": "alembic", "ds13-levels": "busts-in-silhouette", "ds13-flynn": "control-knobs", "ds13-threads": "puzzle-piece", "ds13-openmp": "handshake", "ds13-messages": "open-mailbox-with-raised-flag", "ds13-ranks": "input-numbers", "ds13-lab": "gear", "l18-brain": "brain", "l18-powers": "high-voltage", "l18-machines": "desktop-computer", "l18-catch": "warning", "l18-camera": "eyes", "l18-evolve": "dna", "l18-wlab": "hammer-and-pick", "l19-unsup": "artist-palette", "l19-wiring": "link", "l19-winner": "trophy", "l19-learn": "handshake", "l19-unfold": "world-map", "l19-wlab": "paintbrush", "l20-cells": "puzzle-piece", "l20-hood": "house", "l20-rules": "clipboard", "l20-life": "seedling", "l20-wild": "fire", "l20-wlab": "hammer-and-pick",
}
URL = "https://cdn.jsdelivr.net/npm/@iconify-json/fluent-emoji-flat@1/icons.json"
OUT = os.path.join(os.path.dirname(__file__), "..", "vendor", "fluent-emoji.js")

data = json.load(urllib.request.urlopen(URL))
W, H = data.get("width", 32), data.get("height", 32)
svgs = {}
for name in sorted(set(MAP.values()) | set(TOPICS.values())):
    ic = data["icons"].get(name)
    if not ic:
        print("missing icon:", name); continue
    svgs[name] = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{ic.get("left", 0)} {ic.get("top", 0)} {ic.get("width", W)} {ic.get("height", H)}">{ic["body"]}</svg>'
with open(OUT, "w", encoding="utf-8") as f:
    f.write("/* Fluent Emoji (Flat) by Microsoft Corporation, MIT License. https://github.com/microsoft/fluentui-emoji\n"
            "   Generated by tools/emoji-build.py from @iconify-json/fluent-emoji-flat. Do not edit by hand. */\n")
    f.write("window.FLUENT_EMOJI = " + json.dumps({"map": MAP, "topics": {k: v for k, v in TOPICS.items() if v in svgs}, "svg": svgs}, ensure_ascii=False) + ";\n")
print(f"wrote {OUT}: {len(svgs)} icons")
