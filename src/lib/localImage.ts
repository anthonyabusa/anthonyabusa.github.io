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

// Third-party book covers (Open Library, Apple) are served from this site.
// scripts/fetch-covers.mjs downloads each one once and writes two WebP files
// (sized to fill a 2:3 tile 200px and 340px wide, never upscaled) into
// public/library-covers/, listed in src/data/library-covers.json by cover URL
// with the tile width each file fills. The
// shelf offers the browser both and lets it pick by tile width and pixel
// density (see SHELF_SIZES). Decision 2026-12-16: host them, credit the sources
// on /library. Before that every Open Library cover cost two redirects through
// archive.org and took seconds on a bad day.
import hosted from '../data/library-covers.json';

// `page` marks the larger file written for a book's own page (covers whose
// original has the pixels for it, today Apple's); the shelf never offers it.
type HostedFile = { file: string; w: number; page?: boolean };
const hostedByUrl = hosted as Record<string, HostedFile[]>;
const at = (f: HostedFile) => `/library-covers/${f.file}`;

export function hostedCover(url?: string): { src: string; srcset?: string } | undefined {
  const files = (url ? hostedByUrl[url] : undefined)?.filter((f) => !f.page);
  if (!files?.length) return undefined;
  const large = files[files.length - 1];
  return {
    src: at(large),
    srcset: files.length > 1 ? files.map((f) => `${at(f)} ${f.w}w`).join(', ') : undefined,
  };
}

// The cover for /library/<book>/, shown whole at 200px wide: the page file when
// there is one (400px for a 2x desktop, what the Apple hotlink used to supply),
// else the largest shelf file, which for Open Library is the whole original.
export function hostedPageCover(url?: string): string | undefined {
  const files = url ? hostedByUrl[url] : undefined;
  const file = files?.find((f) => f.page) ?? files?.at(-1);
  return file && at(file);
}

// A book synced since the last run of that script has no local files yet. It
// falls back to the hotlinked cover so the shelf never shows a hole. Both hosts
// serve more than one size; a cover is never stretched to save bytes.
//   Open Library: -M is 180px wide, -L about 330px (500px tall). The shelf tile
//     is 196px on a desktop, so -M only fits narrow 1x layouts; -L is the norm.
//   Apple: any size on request, 200px and 340px to match the local files.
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
