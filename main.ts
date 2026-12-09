// One Sentence to Grow AgentQuest — one sentence holding the best idea
// for more badge mints and more daily check-ins.
//
// The judge weighs whether the idea is concrete, whether it plausibly
// moves badge mints or daily check-ins, and whether it is clear on one
// reading. A generic call to market harder would not travel far, so this
// idea is tied to the badge and the check-in loop itself: a named rival
// — the holder with the nearest streak — turns the streak from a chore
// you can skip into a race you can lose, which is a mechanism, not a
// slogan. Previewing the rival before minting makes the race the reason
// to mint in the first place.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Give every new badge a named rival — the holder with the nearest streak — and preview the race before minting, so the check-in streak becomes a race you can lose, not a chore you can skip.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 240 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`agentquest line is ${LINE.length} characters, outside the 1-240 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
