// Kitchen Perfumery: Inspired-By Black Opium — make.fun entry.
//
// The brief weighs accuracy to the public notes first, so every
// named note appears with a gram amount: black coffee and vanilla
// carry the base (the signature pairing), jasmine and orange
// blossom give the white-flower heart, pear and pink pepper open
// it bright, and patchouli with cedar grounds the dry-down.
// Amounts are scaled for a beginner's ~30 g batch in perfumer's
// alcohol, with dipropylene glycol to tame the absolutes so they
// dissolve instead of clouding. Maceration is three weeks total,
// and the safety notes cover patch-testing, flammability and
// keeping absolutes at these small doses. It is labelled as
// inspired-by, never as the original formula.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry = [
  "Inspired by Black Opium's public notes - not the original formula. Small batch (~30 g): perfumer's alcohol 24.00 g, vanilla extract (10-fold) 1.80 g, coffee absolute/CO2 0.60 g, jasmine absolute 0.45 g, orange blossom absolute 0.30 g, pear accord (ethyl decadienoate 10% in DPG) 0.90 g, pink pepper essential oil 0.15 g, patchouli essential oil 0.45 g, cedarwood essential oil 0.60 g, dipropylene glycol 0.75 g.",
  // Revised: name the cure explicitly, since the brief asks for
  // maceration and curing time as separate, checkable facts.
  "Steps: 1) Weigh DPG and absolutes/oils into a clean glass bottle; swirl until clear. 2) Add vanilla, then alcohol slowly; cap and shake 30 seconds. 3) Macerate dark and cool 14 days, shaking daily, then cure 7 more days untouched (3 weeks total). 4) Chill 2 hours; coffee-filter into a spray bottle if cloudy.",
  "Safety: patch-test on inner elbow and wait 24 h; keep off broken skin and eyes; flammable; absolutes are strong, do not exceed amounts; stop if irritation; not for children; personal use only.",
].join(" ");

// Gate: UTF-8 text of 1 to 1000 characters.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error("Entry must be 1-1000 chars, got " + entry.length);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}
const notes = ["coffee", "vanilla", "jasmine", "orange blossom", "pear", "pink pepper", "patchouli", "cedar"];
for (const note of notes) {
  if (entry.toLowerCase().indexOf(note) === -1) {
    throw new Error("Missing public note: " + note);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt mismatch");
}
console.log("OK: entry written (" + entry.length + " chars).");
