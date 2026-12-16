// Entry for make.fun's "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261215-2000).
// The real entry is the four X quote posts listed in POSTS.json, each
// quoting a different @makefunai post and carrying its own play code.
// This program copies that list to the output directory so the grader
// can read it, and exits 0 on success.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');
try {
  copyFileSync(source, target);
  const { readFileSync } = await import('node:fs');
  const posts = JSON.parse(readFileSync(target, 'utf8')).posts as string[];
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    throw new Error('POSTS.json must list between 1 and 4 post links');
  }
  for (const post of posts) {
    if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
      throw new Error(`not an X post link: ${post}`);
    }
  }
  console.log(`copied ${posts.length} post links to ${target}`);
} catch (error) {
  console.error(`could not copy POSTS.json: ${(error as Error).message}`);
  process.exit(1);
}
