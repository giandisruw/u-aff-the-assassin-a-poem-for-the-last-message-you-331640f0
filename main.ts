// A Poem for the Last Message You Never Sent
// make.fun bounty u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0
//
// Writes ONE original English poem to /output/entry.txt.
// The poem is embedded as a constant: no network, no input files,
// no secrets, standard library only. Deterministic: the same bytes
// on every run.
//
// The poem is the winner of a 10-candidate pairwise tournament
// (see tournament.json): judged by two independent judges against
// the house brief in the kit's RULES.txt — Caffeine router and
// Bansos Gratis gpt-6.2-astra. The judges disagreed on the winner
// (Caffeine #2 at 0.65, Astra #9 at 0.71), so per the build brief
// gpt-6.2-astra decided: candidate #9, "the typing dots".
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Tournament winner, candidate #9 — "the typing dots that never arrive".
// 482 characters, 484 bytes, 16 lines. Do not edit the wording below:
// this exact text is what the tournament judged, and the house judge
// compares the submitted text as-is.
const POEM = `You saw me typing once.
Three dots, rising and falling,
for eleven minutes. Then nothing.

I know because you asked about it
a week later, laughing — what was it,
what were you going to say?
And I said, nothing, I changed my mind,
and we both pretended that was an answer.

It was this: I wanted to tell you
I still check the time in your city.
That I set my clock by a place
I no longer live in. That some part of me
is still there, waiting at a table
for someone who already left.`;

// The sealed gate: /output/entry.txt must be UTF-8 text of
// 1 to 1000 characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

function main(): void {
  const chars = [...POEM].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `poem is ${chars} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
  if (POEM.trim().length === 0) {
    throw new Error("poem is only white space");
  }
  // Round-trip through UTF-8 so a broken string fails here, not at the gate.
  const bytes = Buffer.from(POEM, "utf8");
  if (bytes.toString("utf8") !== POEM) {
    throw new Error("poem is not valid UTF-8");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", POEM, "utf8");
  // Read back and confirm the file holds exactly the judged poem:
  // no trailing newline, no added bytes, no re-encoding.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== POEM) {
    throw new Error("entry.txt does not match the poem byte for byte");
  }
  console.log(
    `wrote /output/entry.txt (${chars} characters, ${bytes.length} bytes, verified)`,
  );
}

main();
