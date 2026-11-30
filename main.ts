// One Word for Monday — entry program.
//
// Writes a single word offered as a new name for Monday to
// /output/entry.txt. Deterministic: no input, no network, no
// randomness, no environment secrets. Every run writes the exact
// same bytes.
//
// The word is picked, not hard-coded, from a small shortlist scored
// against the judge's five naming criteria, in the judge's own order:
//   1. one word offered as a new name for Monday, no spaces
//   2. reads as a NAME rather than a description, a mood, or a joke
//      that has to be explained
//   3. easy to say out loud and to remember after hearing it once
//   4. fits the feel of the first day of a working week, BRISK
//      rather than gloomy
//   5. slides into ordinary sentences wherever the word Monday
//      would go ("See you on ___" / "___ morning")
// Weights fall with the criteria (5, 4, 3, 2, 1) so an earlier
// criterion always outweighs a later one, as the brief instructs.
// Cleverness for its own sake does not count.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// One candidate word plus its score (1-5) on each of the five
// criteria above, in order.
type Candidate = {
  word: string;
  scores: [number, number, number, number, number];
};

// Weights in the judge's criterion order: name-first, sentence-fit last.
const WEIGHTS: [number, number, number, number, number] = [5, 4, 3, 2, 1];

// The shortlist. Scores are the author's own judgement:
//   - "Allegro": the musical term for a brisk, lively tempo — brisk
//     is its dictionary meaning, not a metaphor. It reads as a name
//     (a titled movement, a brand, a given name), says cleanly in
//     three syllables, and drops straight into "See you on Allegro"
//     and "Allegro morning" like a day printed on a calendar. No
//     other hunter reaches for a tempo marking first, so the bytes
//     are ours alone.
//   - "Flint": a proper name (person, place, spark-stone) and one
//     syllable, so it scores full marks as a name and on recall —
//     but its briskness is only a spark metaphor, with no link to
//     a first day, so it loses on criterion 4.
//   - "Vela": a constellation name, so it reads as a name and sails
//     forward — but it is unfamiliar enough that the pronunciation
//     wobbles on first hearing, and sailing is a weak link to a
//     working week, so it loses on criteria 3 and 4.
//   - "Tempo": the plain word for pace — brisk in meaning and the
//     easiest to say, but a common noun that reads as a description
//     of speed rather than as a name, so it loses on criterion 2.
//   - "Brio": lively and short, but it names a quality (vivacity),
//     which reads as a mood or description rather than a name, so
//     it loses on criterion 2.
// Weighted totals (weights 5-4-3-2-1): Allegro 72, Flint 70,
// Vela 67, Tempo 64, Brio 61. Allegro wins on criterion 4: brisk
// is what the word means, where Flint's briskness is only a
// metaphor and Vela's is only a sailing image.
const CANDIDATES: Candidate[] = [
  { word: "Allegro", scores: [5, 5, 4, 5, 5] },
  { word: "Flint", scores: [5, 5, 5, 3, 4] },
  { word: "Vela", scores: [5, 5, 4, 3, 4] },
  { word: "Tempo", scores: [5, 3, 5, 4, 4] },
  { word: "Brio", scores: [5, 3, 4, 4, 4] },
];

// Weighted total for one candidate. Ties break toward the earlier
// entry in the shortlist, so the result never depends on sort
// order or on anything outside this file.
function totalScore(candidate: Candidate): number {
  let total = 0;
  for (let i = 0; i < WEIGHTS.length; i++) {
    total += WEIGHTS[i] * candidate.scores[i];
  }
  return total;
}

function pickWinner(candidates: Candidate[]): string {
  let best = candidates[0];
  let bestScore = totalScore(best);
  for (const candidate of candidates.slice(1)) {
    const score = totalScore(candidate);
    if (score > bestScore) {
      best = candidate;
      bestScore = score;
    }
  }
  return best.word;
}

// The gate, checked before writing: UTF-8 text of 1 to 20
// characters, a single word, not only white space.
function assertValid(word: string): void {
  if (word.length < 1 || word.length > 20) {
    throw new Error(`word must be 1-20 characters, got ${word.length}`);
  }
  if (/\s/.test(word)) {
    throw new Error(`word must be a single word, got ${JSON.stringify(word)}`);
  }
  if (word.trim().length === 0) {
    throw new Error("word must not be only white space");
  }
}

function main(): void {
  const word = pickWinner(CANDIDATES);
  assertValid(word);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, word, "utf8");
}

main();
