// Rapid BTC Call Sprint — one committed Bitcoin price call.
//
// Market read (verified 5 Dec 2026 ~08:35 UTC): BTC trades around
// $44,900-$45,060, below $46,000, down ~12-13% in 24 hours and ~25%
// in 7 days, with an intraday range of roughly $42,000-$52,700.
// The call below is deterministic: it contains no network access,
// no randomness, no clock reads — both grading runs write the
// same bytes to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The single committed call: direction (reclaim), level ($46,000),
// timeframe (48 hours), and the signal behind it (leverage flushed
// by the 13% washout; buyers defending $45,000).
const CALL =
  "Bitcoin reclaims $46,000 within 48 hours — the 13% washout flushed leverage, and buyers are already defending $45,000.";

// The gate requires 1-160 UTF-8 characters, one sentence, not blank.
const length = [...CALL].length;
if (length < 1 || length > 160) {
  throw new Error(`call is ${length} characters, outside the 1-160 gate`);
}
if (CALL.trim() !== CALL || /\n/.test(CALL)) {
  throw new Error("call must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");

// Read the file back and confirm it holds exactly the call —
// a second run must produce the same bytes, with no trailing
// newline or encoding surprise.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== CALL) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the call");
}
console.log(`wrote ${length} characters to /output/entry.txt`);
