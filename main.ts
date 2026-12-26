// Two Drops Left: a passive-aggressive coffee machine note (<=180 chars).
// A bank of original candidate notes is scored deterministically against
// the published judge criteria, in the judge's order of importance:
//   1. on subject: a note taped to a shared machine about two drops left
//   2. instant laugh: a concrete visual gag, no second read needed
//   3. office satire: polite surface, recognisable sting underneath
//   4. clear and tight: one clean line, easy to picture above the pot
//   5. specific and fresh: the two drops themselves do the cutting
// The winner is written to /output/entry.txt. Node stdlib only, no
// network, fully deterministic: same input bank, same winner, every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 180;

const candidates: string[] = [
  "Friendly reminder: two drops is not 'leaving some for the next person,' unless the next person is an ant. Please brew fresh. Thanks!",
  "Thanks for the two drops! I used one to confirm it was coffee and saved the other for whoever's next. Please brew a pot. :)",
  "Per my last sip: two drops is not 'some left,' it's a rumor. Please brew the next pot. With love and mild concern, The Rest of Us.",
  "Whoever left two drops — bold of you to call that 'not empty.' The new pot is brewing; your thank-you note is the first cup. :)",
  "To the artist who left two drops: minimalism is lovely, but coffee is better. The next pot is on you — literally, please.",
  "Two drops left, so technically you didn't finish it. Technically, I'm not annoyed. Please brew the next pot. :)",
  "Thank you to whoever left two drops: we've framed them as proof that 'empty' is apparently a team decision. Fresh pot's on. You're welcome.",
  "Shoutout to whoever left two drops and walked away a hero: the pot is empty, the lesson is brewing, and so is your replacement pot.",
];

// Words that make the sting land as a picture, not an abstraction.
const visualGags = ["ant", "framed", "rumor", "minimalism", "hero", "confirm"];
// Polite surface markers: the note must stay impeccably courteous.
const politeMarkers = ["please", "thanks", "thank you", "friendly", "with love", ":)"];
// Office-satire phrases a tired colleague would actually tape up.
const satireMarkers = [
  "friendly reminder",
  "per my last",
  "technically",
  "team decision",
  "you're welcome",
  "bold of you",
  "shoutout",
];
// Stock phrasing the judge is told to penalise.
const stockPhrases = ["you know who you are", "just saying", "common courtesy", "be considerate"];

function countHits(text: string, phrases: string[]): number {
  const lower = text.toLowerCase();
  return phrases.filter((p) => lower.includes(p)).length;
}

function score(line: string): number {
  const lower = line.toLowerCase();
  let s = 0;

  // 1. On subject, or it loses to anything that is: two drops + the pot.
  if (lower.includes("two drops")) s += 40;
  if (/\b(pot|brew|coffee|machine)\b/.test(lower)) s += 15;
  if (/\b(brew|fresh pot|next pot|new pot)\b/.test(lower)) s += 10; // asks for the fix

  // 2. Instant laugh: one concrete visual gag beats a general complaint.
  s += countHits(line, visualGags) * 14;

  // 3. Razor-sharp satire under a polite surface: both layers required.
  s += countHits(line, politeMarkers) * 6;
  s += countHits(line, satireMarkers) * 9;
  if (countHits(line, politeMarkers) > 0 && countHits(line, satireMarkers) > 0) s += 8;

  // 4. Clear and tight: reward the 110-160 sweet spot, punish sprawl.
  if (line.length >= 110 && line.length <= 160) s += 12;
  else if (line.length > 165) s -= 10;
  else if (line.length < 90) s -= 6;

  // 5. Freshness: the two drops do the cutting; stock lines sink.
  if (lower.includes("two drops") && countHits(line, visualGags) > 0) s += 10;
  s -= countHits(line, stockPhrases) * 20;

  // A short final sentence reads like the tape going up: small bonus.
  const sentences = line.split(/[.!?]\s+/).filter(Boolean);
  const last = sentences[sentences.length - 1] ?? "";
  if (last.length > 0 && last.length <= 22) s += 5;

  return s;
}

const ranked = candidates
  .map((line) => ({ line, points: score(line) }))
  .filter((c) => c.line.length >= 1 && c.line.length <= LIMIT)
  .sort((a, b) => b.points - a.points || a.line.length - b.line.length);

if (ranked.length === 0) throw new Error("no candidate within the character limit");
const winner = ranked[0].line;
if (winner.includes("\n")) throw new Error("entry must be one line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner, "utf8");
console.log(`winner (${winner.length}/${LIMIT} chars, score ${ranked[0].points}): ${winner}`);
for (const c of ranked.slice(1)) console.log(`  ${c.points}\t${c.line.length}\t${c.line}`);
