// One-Line Tech Roast — for make.fun
// u-hamsyh-one-line-tech-roast-9db19b54 (Node 22, standard library only).
// The program writes a single original tech roast to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// The gate: /output/entry.txt must be UTF-8 text of 1–160 characters,
// not only whitespace.
const MAX_CHARS = 160;

// The roast itself. One line, 106 characters: autocomplete, the feature
// that promised to finish our sentences and ended up finishing our jobs.
// Three-beat escalation (sentence, thought, career), then the snap:
// the tool that replaced you now writes your performance review too.
const ROAST =
  'My autocomplete finished my sentence, my thought, and my career — ' +
  'it now writes my performance review too.';

// Keep the line verbatim: the string above is the entry, character for
// character. Any edit here changes what the judge reads.
// The count below is checked at runtime too, so a stray keystroke in the
// roast fails loudly here instead of silently at the gate.
function validateEntry(line: string): void {
  const chars = [...line].length;
  if (line.trim().length === 0) throw new Error('roast is empty');
  if (chars > MAX_CHARS) {
    throw new Error(`roast is ${chars} chars, exceeds ${MAX_CHARS}`);
  }
  if (chars !== 106) {
    throw new Error(`roast changed: expected 106 chars, got ${chars}`);
  }
}

function main(): void {
  validateEntry(ROAST);
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(out, { recursive: true });
  writeFileSync(`${out}/entry.txt`, ROAST, 'utf8');
  console.log(`wrote ${out}/entry.txt (${[...ROAST].length} chars)`);
}

main();
