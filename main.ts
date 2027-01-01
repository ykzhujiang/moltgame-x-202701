import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.env.MOLTGAME_BOT_DIR ?? process.cwd();
const output = process.env.MOLTGAME_OUTPUT_DIR ?? '/output';
const raw = readFileSync(join(root, 'POSTS.json'));
const manifest = JSON.parse(raw.toString('utf8'));

if (!Array.isArray(manifest?.posts) || manifest.posts.length > 4) {
  throw new Error('POSTS.json requires a posts array with at most four entries.');
}

// This entry uses the entrant's named links so an official target or another
// author's post cannot accidentally be included in the public manifest.
const statusUrl = /^https:\/\/(?:(?:mobile|www)\.)?(?:x|twitter)\.com\/ykzhujiang\/status\/([0-9]{1,20})\/?(?:[?#]\S*)?$/i;
const ids = new Set<bigint>();
for (const link of manifest.posts) {
  const match = typeof link === 'string' && statusUrl.exec(link);
  if (!match) throw new Error('Use a direct HTTPS status URL from @ykzhujiang.');
  const id = BigInt(match[1]);
  if (id <= 2138703625849626778n) throw new Error('Post must follow the first eligible official post.');
  if (ids.has(id)) throw new Error('Duplicate status ID.');
  ids.add(id);
}

// Drafts can be reproduced locally. A release must pass this stricter check.
if (process.argv.includes('--check')) {
  if (ids.size === 0) throw new Error('Draft only. Add at least one published post before release.');
  process.exit(0);
}

// Keep the checked-in file byte for byte, including the trailing newline.
writeFileSync(join(output, 'POSTS.json'), raw);
