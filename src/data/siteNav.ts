// Site navigation, one source for the header, the mobile menu and the footer
// index. The header holds five items (CRITIQUE.md section 5: "cut the nav to
// five"); everything else stays reachable from the footer index and the mobile
// menu's "More" group, so no page loses its route.
import { flags } from './flags';

export type NavLink = { href: string; label: string; also?: string[] };

// `also`: extra path prefixes that light up a link.
export const primaryNav: NavLink[] = [
  { href: '/projects', label: 'Work', also: ['/experience', '/work/'] },
  { href: '/blog', label: 'Writing' },
  { href: '/about', label: 'About' },
  { href: '/now', label: 'Now' },
  { href: '/contact', label: 'Contact' },
];

export const moreNav: NavLink[] = [
  { href: '/experience', label: 'Experience' },
  { href: '/workspace', label: 'Workspace' },
  { href: '/library', label: 'Library' },
  { href: '/papers', label: 'Papers' },
  { href: '/plotted', label: 'Plotted' },
  { href: '/apps', label: 'Apps' },
  // Consulting landing: only surfaced once its flag is flipped on.
  ...(flags.workWithMe ? [{ href: '/work-with-me', label: 'Work With Me' }] : []),
  // Bio-link page: footer index and mobile More group only, never the header.
  { href: '/hi', label: 'Links' },
  { href: '/privacy', label: 'Privacy' },
];

export const isActive = (pathname: string, link: NavLink) =>
  [link.href, ...(link.also ?? [])].some((p) => pathname.startsWith(p));
