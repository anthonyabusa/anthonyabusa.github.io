// Build-time image lookup. Content and data files refer to images by a site
// path ("/covers/x.png", "/screenshots/y.png"). When a file with that name sits
// in src/assets/, this returns its metadata so the page can render it through
// Astro's <Image> (resized WebP, real width and height). When it does not (a
// third-party URL, or a file still served from public/), it returns undefined
// and the page falls back to a plain <img>.
import type { ImageMetadata } from 'astro';

const assets = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/{covers,screenshots}/*.{png,jpg,jpeg,webp}',
  { eager: true },
);

const byPath = new Map<string, ImageMetadata>(
  Object.entries(assets).map(([key, mod]) => [key.replace('../assets', ''), mod.default]),
);

export function localImage(path?: string): ImageMetadata | undefined {
  return path ? byPath.get(path) : undefined;
}

// Third-party book covers (Open Library, Apple) stay hotlinked: the artwork is
// not ours to re-host. Both hosts serve more than one size, so the shelf offers
// the browser a small and a large file and lets it pick by tile width and pixel
// density (see SHELF_SIZES). A cover is never stretched to save bytes: the small
// file is taken only where it already covers the tile.
//   Open Library: -M is 180px wide, -L about 330px (500px tall). The shelf tile
//     is 196px on a desktop, so -M only fits narrow 1x layouts; -L is the norm.
//   Apple: any size on request. 200px covers the desktop tile at 1x; 340px is
//     the size the shelf has always asked for, kept as the large step so no
//     screen downloads more than it did before.
export function shelfCover(url: string): { src: string; srcset?: string } {
  const ol = /^(https:\/\/covers\.openlibrary\.org\/.+)-L\.jpg$/.exec(url);
  if (ol) return { src: url, srcset: `${ol[1]}-M.jpg 180w, ${url} 330w` };
  const mz = /^(.+mzstatic\.com\/.+\/)\d+x\d+bb\.jpg$/.exec(url);
  if (mz) return { src: `${mz[1]}340x510bb.jpg`, srcset: `${mz[1]}200x300bb.jpg 200w, ${mz[1]}340x510bb.jpg 340w` };
  return { src: url };
}

// Width of one shelf tile's cover at each breakpoint of the /library grid
// (2, 3, 4 then 5 columns, px-6 gutters, gap-4 then gap-5, 1px card border),
// measured in the browser from 320 to 1920 wide. Keep in step with that grid.
export const SHELF_SIZES =
  '(min-width: 1120px) 197px, (min-width: 1024px) calc(20vw - 27px), (min-width: 768px) calc(25vw - 29px), (min-width: 640px) calc(33.4vw - 31px), calc(50vw - 34px)';
