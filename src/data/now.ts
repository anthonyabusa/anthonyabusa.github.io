// What has Anthony's attention this season. Read by /now (the full page) and
// by the Now panel on the home page, so the two can never drift apart.
// Update the date and the lists by hand; keep each line concrete and short.
// DRAFT COPY: every line below needs Anthony's sign-off before this ships.
//
// Links: write [text](href) inside a line. Link each project, company or page
// the first time a line names it. parseInline() turns the line into segments
// and InlineText.astro renders them as real anchors, so no HTML lives here.
// Internal hrefs start with "/" and end with "/"; external ones with https://.
import { flags } from './flags';

export const nowUpdated = '2026-12-10';

export type InlineSegment = { text: string; href?: string };

// Splits "a [b](/c/) d" into text and link segments. Anything that is not a
// site-relative or https href stays plain text, so a typo can never become a
// javascript: or protocol-relative link.
export function parseInline(line: string): InlineSegment[] {
  const out: InlineSegment[] = [];
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  for (const m of line.matchAll(pattern)) {
    const [whole, text, href] = m;
    const safe = /^\/(?!\/)/.test(href) || href.startsWith('https://');
    if (!safe) continue;
    if (m.index > last) out.push({ text: line.slice(last, m.index) });
    out.push({ text, href });
    last = m.index + whole.length;
  }
  if (last < line.length) out.push({ text: line.slice(last) });
  return out;
}

const navore = '/experience/navore-market-aggtech-startup/';
// The consulting page is linked only once its flag is on; until then the
// line points at the contact page.
const consulting = flags.workWithMe ? '/work-with-me/' : '/contact/';

export const nowSections: { label: string; items: string[] }[] = [
  {
    label: 'Work',
    items: [
      `As CTO & Head of Strategy at [Navore Market](${navore}): delivery, the [distribution hub network](${navore}#result-hubs), and the data that tells us what's working.`,
      `Taking on a small number of [consulting engagements](${consulting}) in operations and AI implementation.`,
    ],
  },
  {
    label: 'Building',
    items: [
      '[Metis](/projects/personal-ai-operations-system/), the AI operating system that runs my own work. Lately: making it run longer on its own without breaking anything.',
      '[Plotted](/plotted/), a gallery of data stories built on public data.',
      'Small parts on a 3D printer, designed in code.',
    ],
  },
  {
    label: 'Writing',
    items: [
      'A series on virtues and their counterfeits: compassion and pity, confidence and arrogance, and the evidence that tells them apart.',
    ],
  },
  {
    label: 'Reading',
    items: ['Whatever [the bookshelf](/library/) says is next. The full list lives in [the Library](/library/).'],
  },
];
