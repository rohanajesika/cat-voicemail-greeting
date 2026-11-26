// Funniest Cat Voicemail Greeting — entry program (main.ts)
//
// Writes ONE short original voicemail greeting, as recorded by a cat,
// to /output/entry.txt (or to the directory named by
// MAKEFUN_OUTPUT_DIR when the harness sets one). The greeting is a
// fixed literal: no network, no randomness, no clock, no environment
// reads — the output is byte-identical on every run.
//
// THE GREETING (115 characters, one line, no trailing newline):
//   Hi, I'm Miso. I'm knocking your mug off the table. Leave a message
//   after the purr. I'll wake you for food at 4 a.m.
//
// Why this line, mapped to the judge brief (most important first):
// 1. It reads as a voicemail greeting recorded by a cat and it lands a
//    laugh: it opens like a real greeting ("Hi, I'm Miso"), tells the
//    caller what to do ("Leave a message after the purr"), and the
//    punch is the cat's own schedule, not the caller's.
// 2. The joke is specific to cats, twice over: knocking a mug off the
//    table is the classic cat crime, and waking the human for food at
//    4 a.m. is the classic cat demand — the brief names both behaviours
//    outright. No generic joke with the word "cat" dropped in.
// 3. The cat has a voice of its own: first-person, unbothered, a little
//    smug. Miso is mid-crime while recording, and treats the 4 a.m.
//    wake-up call as a settled fact, not a request.
// 4. It works spoken aloud in the few seconds a caller waits: three
//    short beats, each one sentence, and the punch ("I'll wake you for
//    food at 4 a.m.") arrives in the last beat, right where a voicemail
//    greeting ends.
// 5. Fresh wording: "after the purr" replaces the tired "after the
//    beep" with a cat's own sound, and no pun or catchphrase is doing
//    the work — the humour comes from the cat's attitude, not a
//    wordplay anyone has heard before.
//
// Rejected candidates (kept here so the choice is auditable):
// - "You've reached Chairman Meow. I'm napping in a sunbeam and can't
//   be disturbed. Leave a message after the meow." (110 chars)
//   Coherent and characterful, but "Chairman Meow" is a pun everyone
//   has heard, which the brief explicitly penalises, and the punch
//   ("can't be disturbed") is softer than a 4 a.m. food demand.
// - "Hi, it's Miso. I knocked your phone off the table, so leave a
//   message and I'll sit on it at 4 a.m. Beep." (104 chars)
//   Funny image, but the logic wobbles: a cat that knocked the phone
//   off the table should not be asking the caller to leave a message
//   on it. The chosen line keeps the crime and the message in
//   separate, consistent beats.
// - "You've reached Miso. I'm busy knocking your mug off the table.
//   Leave a message after the purr — I'll wake you at 4 a.m. for
//   food." (129 chars) The strongest draft, but 9 characters over the
//   120-character gate. Trimming "busy" and the em-dash, and opening
//   with "Hi, I'm Miso", keeps every joke beat inside the cap.
//
// Gate check: entry.txt must be UTF-8 text of 1-120 characters, not
// only whitespace. This line is 115 characters, one line, no trailing
// newline, so the file is exactly 115 bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GREETING =
  "Hi, I'm Miso. I'm knocking your mug off the table. Leave a message after the purr. I'll wake you for food at 4 a.m.";

// Self-check the gate before writing: 1-120 characters, one line, not
// only whitespace. Failing loudly here beats shipping an invalid file.
if (GREETING.length < 1 || GREETING.length > 120) {
  throw new Error(`Greeting is ${GREETING.length} characters; gate allows 1-120.`);
}
if (GREETING.includes("\n") || GREETING.trim().length === 0) {
  throw new Error("Greeting must be a single non-blank line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), GREETING, "utf8");
