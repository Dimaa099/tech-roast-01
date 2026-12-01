// One-Line Tech Roast — for make.fun
// u-hamsyh-one-line-tech-roast-9db19b54 (Node 22, standard library only).
// The program writes a single original tech roast to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One line, 106 characters: a roast of autocomplete, the feature that
// promised to finish our sentences and ended up finishing our jobs.
// Three-beat escalation (sentence, thought, career), then the snap:
// the tool that replaced you now writes your performance review too.
const roast =
  "My autocomplete finished my sentence, my thought, and my career — " +
  "it now writes my performance review too.";

if ([...roast].length > 160) throw new Error('roast exceeds 160 characters');
if (roast.trim().length === 0) throw new Error('roast is empty');

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, roast, 'utf8');
console.log(`wrote ${out}/entry.txt (${[...roast].length} chars)`);
