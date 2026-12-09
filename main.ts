// Entry program for the Boost X Daily 20261209 bounty (Node 22, stdlib only).
// It copies POSTS.json from the repository root to the output directory,
// byte for byte, and exits 0. That is all it has to do: the entry is the
// posts themselves — four posts by @Sukasukajapane, each quoting or replying
// directly to a different @makefunai pool post, in its own words, carrying
// make.fun or @makefunai and the play code makefun-mango-violin-leaf. The
// house reads POSTS.json from this repository and the posts' reposts, quotes
// and likes from X; nothing this program writes is scored.
//
// Local run (run twice; both runs must exit 0 and write identical bytes):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
const bytes = readFileSync(join(botDir, 'POSTS.json'));
writeFileSync(join(outputDir, 'POSTS.json'), bytes);
