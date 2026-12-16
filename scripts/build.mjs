import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const PROJECT_DIR = resolve(process.cwd(), 'disney-clasico-2027/proyecto');
const INDEX_PATH = resolve(PROJECT_DIR, 'index.html');
const CSS_PATH = resolve(PROJECT_DIR, 'styles.css');
const JS_PATH = resolve(PROJECT_DIR, 'script.js');

function hashFile(filePath) {
  const data = readFileSync(filePath);
  return createHash('sha256').update(data).digest('hex').slice(0, 8);
}

function collectAssets(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      collectAssets(full, out);
    } else if (entry.isFile() && !entry.name.endsWith('.txt') && !entry.name.startsWith('.')) {
      const rel = relative(PROJECT_DIR, full).replace(/\\/g, '/');
      out.push([rel, full]);
    }
  }
  return out;
}

const assetPairs = [
  ...collectAssets(resolve(PROJECT_DIR, 'img')),
  ...collectAssets(resolve(PROJECT_DIR, 'videos'))
];
const faviconPath = resolve(PROJECT_DIR, 'favicon.ico');
if (existsSync(faviconPath)) assetPairs.push(['favicon.ico', faviconPath]);
assetPairs.sort((a, b) => a[0].localeCompare(b[0]));

const assetHashes = {};
const imgHashes = {};
for (const [rel, full] of assetPairs) {
  const h = hashFile(full);
  assetHashes[rel] = h;
  if (rel.startsWith('img/')) imgHashes[rel] = h;
}

let updatedCount = 0;

const css = readFileSync(CSS_PATH, 'utf8');
const updatedCss = css.replace(
  /(url\(["']?)((?:img|videos)\/[^"')\s?]+)(?:\?v=[^"')]*)?(["']?\))/g,
  (m, pre, path, post) => (assetHashes[path] ? `${pre}${path}?v=${assetHashes[path]}${post}` : m)
);
if (updatedCss !== css) {
  writeFileSync(CSS_PATH, updatedCss, 'utf8');
  updatedCount++;
}

const js = readFileSync(JS_PATH, 'utf8');
const updatedJs = js.replace(
  /\/\*ASSET_V\*\/[\s\S]*?\/\*END_ASSET_V\*\//,
  `/*ASSET_V*/${JSON.stringify(imgHashes)}/*END_ASSET_V*/`
);
if (updatedJs !== js) {
  writeFileSync(JS_PATH, updatedJs, 'utf8');
  updatedCount++;
}

const cssHash = hashFile(CSS_PATH);
const jsHash = hashFile(JS_PATH);

const html = readFileSync(INDEX_PATH, 'utf8');
const updatedHtml = html
  .replace(/href="styles\.css(?:\?v=[^"]*)?"/, `href="styles.css?v=${cssHash}"`)
  .replace(/src="script\.js(?:\?v=[^"]*)?"/, `src="script.js?v=${jsHash}"`)
  .replace(
    /\b(href|src|srcset|poster|data-src)="((?:favicon\.ico|(?:img|videos)\/[^"?\s]+))(?:\?v=[^"]*)?"/g,
    (m, attr, path) => (assetHashes[path] ? `${attr}="${path}?v=${assetHashes[path]}"` : m)
  );

if (updatedHtml !== html) {
  writeFileSync(INDEX_PATH, updatedHtml, 'utf8');
  updatedCount++;
}

console.log(
  `Cache versions synced (${updatedCount} file(s) updated; css=${cssHash}, js=${jsHash}, assets=${Object.keys(assetHashes).length}).`
);
