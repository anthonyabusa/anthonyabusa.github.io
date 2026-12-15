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
// not ours to re-host. Apple's image host serves any size on request, so ask
// for about twice the shelf tile instead of the 600px default.
export function shelfCover(url: string): string {
  return url.replace(/(mzstatic\.com\/.+\/)\d+x\d+bb\.jpg$/, '$1340x510bb.jpg');
}
