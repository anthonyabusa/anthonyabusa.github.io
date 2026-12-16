// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { flags } from './src/data/flags.ts';

// #439 ascii-lab settings capture. configureServer only exists on the DEV
// server, so this middleware is dev/preview-only by construction: the static
// production build has no /api routes and never includes this code. The lab
// page auto-POSTs its tune JSON here; the reviewing agent reads
// .ascii-tune/latest.json off the preview host once tuning is done, so no
// settings ever need to be pasted back by hand.
const asciiTuneCapture = () => ({
  name: 'ascii-tune-capture',
  configureServer(server) {
    const dir = path.resolve('.ascii-tune');
    server.middlewares.use('/api/ascii-tune', (req, res) => {
      if (req.method === 'POST') {
        let body = '';
        req.on('data', (c) => { body += c; });
        req.on('end', () => {
          try {
            const stamped = { savedAt: new Date().toISOString(), tune: JSON.parse(body) };
            fs.mkdirSync(dir, { recursive: true });
            fs.writeFileSync(path.join(dir, 'latest.json'), JSON.stringify(stamped, null, 2));
            fs.appendFileSync(path.join(dir, 'history.jsonl'), JSON.stringify(stamped) + '\n');
            res.setHeader('content-type', 'application/json');
            res.end('{"ok":true}');
          } catch {
            res.statusCode = 400;
            res.end('{"ok":false}');
          }
        });
        return;
      }
      if (req.method === 'GET') {
        const f = path.join(dir, 'latest.json');
        res.setHeader('content-type', 'application/json');
        res.end(fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : 'null');
        return;
      }
      res.statusCode = 405;
      res.end();
    });
  },
});

export default defineConfig({
  site: 'https://anthonyabusa.com',
  // Astro 7 changed the default to 'jsx', which drops the space between
  // adjacent inline elements. `true` keeps the Astro 6 whitespace, so the
  // rendered text is unchanged by the upgrade.
  compressHTML: true,
  redirects: {
    '/blog/three-days-of-sunlight': '/blog/three-days-of-sun',
    // The old bio-link hub. Social bios still point here, so it forwards to /hi.
    '/links': '/hi',
    // The trading bot project was removed from the site (2026-12-15).
    '/projects/polymarket-trading-bot': '/projects',
  },
  // Sitemap follows the noindex pages: ascii-lab always, /work-with-me while
  // flags.workWithMe is off (the same flag that sets its noindex tag), and the
  // old Navore address, which is a hash-keeping redirect page (see that file).
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/ascii-lab/') &&
        !page.includes('/experience/navore-market-aggtech-startup/') &&
        (flags.workWithMe || !page.includes('/work-with-me/')),
    }),
  ],
  vite: {
    plugins: [tailwindcss(), asciiTuneCapture()],
    // Vite 8 (Astro 7) minifies CSS for `esnext` when no target is set, which
    // drops vendor prefixes such as -webkit-backdrop-filter and rewrites media
    // queries to range syntax. These are the Vite 7 defaults the site shipped
    // with, so older Safari keeps getting the same CSS.
    build: { cssTarget: ['chrome107', 'edge107', 'firefox104', 'safari16'] },
  },
});
