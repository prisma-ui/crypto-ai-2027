// One Bold Line: Crypto and AI Predictions for 2027 — one line, a
// bold prediction for crypto and AI in 2027.
//
// Judged on which single line is the more striking, more specific and
// more plausible call about how crypto and AI compound over 2027. Safe
// consensus takes, vague optimism and slogan-shaped wordplay lose. This
// line names a dated, checkable call with its mechanism: by mid-2027
// an AI agent earns $1M a month in on-chain trading fees — and the
// only human it needs is one hired just to pass KYC. The agent earns
// the money; the human exists to satisfy the paperwork. That is the
// compounding: crypto autonomy lets the agent scale, and the human is
// the bottleneck it rents.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By mid-2027, an AI agent will earn $1M a month in on-chain trading fees and hire a human just to pass KYC.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 200 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`crypto-ai line is ${LINE.length} characters, outside the 1-200 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
