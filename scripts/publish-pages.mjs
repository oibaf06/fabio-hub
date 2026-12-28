// Copies the built static site into the branch root used by GitHub Pages.
import { cp, rm, writeFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
await rm(new URL('pages-assets/', root), { recursive: true, force: true });
await cp(new URL('pages-assets/', dist), new URL('pages-assets/', root), { recursive: true });
await cp(new URL('index.html', dist), new URL('index.html', root));
await cp(new URL('favicon.svg', dist), new URL('favicon.svg', root));
await writeFile(new URL('.nojekyll', root), '');
