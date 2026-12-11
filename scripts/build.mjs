import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const PROJECT_DIR = resolve(process.cwd(), 'disney-clasico-2027/proyecto');
const INDEX_PATH = resolve(PROJECT_DIR, 'index.html');

function hashFile(filePath) {
  const data = readFileSync(filePath);
  return createHash('sha256').update(data).digest('hex').slice(0, 8);
}

const cssHash = hashFile(resolve(PROJECT_DIR, 'styles.css'));
const jsHash = hashFile(resolve(PROJECT_DIR, 'script.js'));

const html = readFileSync(INDEX_PATH, 'utf8');
const updated = html
  .replace(/href="styles\.css(?:\?v=[^"]*)?"/, `href="styles.css?v=${cssHash}"`)
  .replace(/src="script\.js(?:\?v=[^"]*)?"/, `src="script.js?v=${jsHash}"`);

if (updated === html) {
  console.log(`Cache versions already up to date (css=${cssHash}, js=${jsHash}).`);
} else {
  writeFileSync(INDEX_PATH, updated, 'utf8');
  console.log(`Updated cache versions: styles.css?v=${cssHash}, script.js?v=${jsHash}`);
}
