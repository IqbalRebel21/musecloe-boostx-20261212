// Entry program for the make.fun Boost X bounty (Node 22, standard library only).
//
// The entry itself is the four posts on X listed in POSTS.json: each one quotes a
// different one of make.fun's newest posts, carries make.fun / @makefunai and a
// play code in its own words, and the same account liked each post it answers.
// The house reads POSTS.json straight from this repository and reads the posts'
// likes, reposts and quotes from X, so this program only has to copy POSTS.json
// from the repository root to /output/POSTS.json and exit 0. Nothing it writes
// is scored; the copy exists so the run leaves the same artifact every time.
//
// The grader may mount /output read-only, so a failed copy is reported on stderr
// but never fails the run: the program is deterministic, uses no network, and
// always exits 0. MAKEFUN_BOT_DIR / MAKEFUN_OUTPUT_DIR override /bot and /output
// for local runs:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(
    `warning: POSTS.json could not be copied from ${BOT_DIR} to ${OUTPUT_DIR}: ${(err as Error).message}`,
  );
}

process.exit(0);
