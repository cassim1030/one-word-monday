// One Word Monday — make.fun program/v1 entry.
// Writes one word, at most 16 characters, to /output/entry.txt
// (the grader reads exactly that file; the gate refuses anything
// over 16 characters or only whitespace).
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE = 'Mondaze';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE + '\n', 'utf8');
