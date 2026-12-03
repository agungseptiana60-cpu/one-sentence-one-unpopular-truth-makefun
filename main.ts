// Entry program for "One Sentence, One Unpopular Truth"
// (u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e).
//
// The entry is a single sentence: a brutally honest, slightly
// unpopular truth about work that most people quietly agree with.
// The grader runs this program and reads the line it writes to
// entry.txt inside the output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised line: the draft hedged with "just showed how little",
// which softens the accusation it is answering. The revision states
// it outright — working from home did not create the laziness, it
// proved most of the office day was never real work — so the line
// stings, names a specific shared experience, and is short enough
// to repeat from memory.
export const ENTRY_LINE =
  "Working from home didn't make us lazy, it proved most of the office day was never real work.";

// The gate for this bounty: entry.txt must be UTF-8 text of 1 to
// 200 characters, not only white space, a single sentence on one
// line. Fail loudly here rather than shipping an invalid entry.
const words = ENTRY_LINE.trim().split(/\s+/).length;
const sentences = ENTRY_LINE.split('.').filter((part) => part.trim().length > 0).length;
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 200 ||
  ENTRY_LINE.trim().length === 0 ||
  ENTRY_LINE.includes('\n') ||
  sentences !== 1
) {
  throw new Error(
    `entry must be one sentence of 1 to 200 characters, got ${ENTRY_LINE.length} characters and ${sentences} sentences`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters, ${words} words)`);
