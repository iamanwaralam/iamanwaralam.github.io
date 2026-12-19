// Gives every page in the sitemap its own HTML file in dist/, so GitHub Pages
// answers those URLs with 200 OK instead of serving 404.html with a 404 status.
//
// The app is a single-page app: each file is a copy of dist/index.html, and
// React Router renders the right page in the browser. index.html has no static
// title/description/canonical (the SEO component sets them per page), so the
// copies don't carry wrong metadata.
//
// For a URL like /projects/netcurb we write dist/projects/netcurb.html, which
// GitHub Pages serves at /projects/netcurb without a trailing-slash redirect.
// When a folder with the same name already exists in dist/ (e.g. /projects,
// which holds the project images), we also write <folder>/index.html.
//
// Runs after `vite build`. New pages only need to be added to public/sitemap.xml.

import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const dist = join(process.cwd(), 'dist');
const indexHtml = readFileSync(join(dist, 'index.html'), 'utf8');
const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');

const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((match) => new URL(match[1]).pathname.replace(/\/+$/, ''))
  .filter((path) => path !== '');

let written = 0;
for (const path of paths) {
  const htmlFile = join(dist, `${path}.html`);
  mkdirSync(dirname(htmlFile), { recursive: true });
  writeFileSync(htmlFile, indexHtml);
  written++;

  const folder = join(dist, path);
  if (existsSync(folder) && statSync(folder).isDirectory()) {
    writeFileSync(join(folder, 'index.html'), indexHtml);
    written++;
  }
}

console.log(`prerender-routes: wrote ${written} files for ${paths.length} routes`);
