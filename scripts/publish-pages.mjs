// Copies the built static site into the branch root used by GitHub Pages.
import { cp, rm, writeFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
await rm(new URL('pages-assets/', root), { recursive: true, force: true });
await cp(new URL('pages-assets/', dist), new URL('pages-assets/', root), { recursive: true });
await cp(new URL('index.html', dist), new URL('index.html', root));
for (const name of ['favicon.svg','favicon.png','icon-192.png','icon-512.png','icon-maskable-192-v2.png','icon-maskable-512-v2.png','logo.png','manifest.webmanifest','sw.js']) await cp(new URL(name, dist), new URL(name, root));
await writeFile(new URL('.nojekyll', root), '');
