import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The Hundred Play Pitch Jam: exactly four lines — Name, Hook, Core loop,
// Why replay — within 120 words / 800 characters. The pitch is a game about
// pitching games, so every play genuinely rewrites itself.
const entry = [
  "Name: Pitch Perfect: 100 Plays",
  "Hook: Every play rewrites the pitch — 100 plays, 100 different games, one leaderboard that never sits still.",
  "Core loop: You get 30 seconds to sell a wild game idea to a fickle crowd, then watch the room rewrite it live.",
  "Why replay: No two pitches ever repeat — new crowds, new twists, and a leaderboard that resets the moment you top it.",
].join("\n");

// Gate: the entry must be UTF-8 text of 1-800 characters, not only
// whitespace, within 120 words.
const chars = [...entry];
const words = entry.split(/\s+/).filter(Boolean);
if (
  chars.length < 1 ||
  chars.length > 800 ||
  words.length > 120 ||
  entry.trim() !== entry ||
  entry.trim().length === 0
) {
  throw new Error(
    `Entry violates the gate (chars ${chars.length}, words ${words.length}).`,
  );
}

// The pitch is exactly four lines in the bounty order — Name, Hook,
// Core loop, Why replay — each labelled, so a missing or reordered line is
// caught before anything is written.
const lines = entry.split("\n");
const labels = ["Name:", "Hook:", "Core loop:", "Why replay:"];
if (
  lines.length !== 4 ||
  !labels.every((label, i) => lines[i].startsWith(label))
) {
  throw new Error(
    `Entry must be exactly 4 labelled lines (found ${lines.length}).`,
  );
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
