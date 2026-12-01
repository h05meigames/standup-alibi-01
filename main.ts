import { mkdirSync, writeFileSync } from "node:fs";

// Standup Alibi Sprint: one original sentence, the funniest excuse for
// missing the morning standup meeting. Revised line (sharper twist): the
// alarm clock itself files a noise complaint and drags its owner into
// mediation — concrete detail (since 7 a.m.), payoff inside one breath,
// and it still sounds like something a person would really say.
const line =
  "Sorry I missed standup — my alarm clock filed a noise complaint against me, and I've been in mediation with it since 7 a.m.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 180
// characters, not only white space. Count Unicode code points (not UTF-16
// units or bytes) so the em dash counts once, and fail loudly instead of
// writing an out-of-range entry.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 180) {
  throw new Error(`line must be 1–180 code points, got ${codePoints}`);
}

// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line, "utf8");
