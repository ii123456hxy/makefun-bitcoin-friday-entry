// Entry for make.fun's "Bitcoin Next Friday: One Number, One Reason" bounty.
// Writes one exact Bitcoin USD price call for next Friday with the single
// reason behind it (at most 160 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const CALL =
  '$45,200 next Friday: steady ETF outflows and thin December liquidity mean every bounce gets sold until spot demand returns.';

if (CALL.length < 1 || CALL.length > 160) {
  console.error(`call must be 1-160 characters, got ${CALL.length}`);
  process.exit(1);
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), CALL + '\n', 'utf8');
