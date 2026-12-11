// Links the numbers quoted on hub pages to the case-study section that
// substantiates them (CRITIQUE.md section 3: "claims carry no linked
// evidence"). Each case study lists its own phrases in
// projects.json -> caseStudy.numberLinks as { match, anchor }.
import projects from './projects.json';

type NumberLink = { match: string; anchor: string };

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function caseHref(slug: string, anchor?: string): string {
  return `/experience/${slug}${anchor ? `#${anchor}` : ''}`;
}

// Returns HTML (render with set:html). Longest phrases win so "12 programs"
// never splits a longer match; text between matches is escaped.
export function linkNumbers(text: string, slug: string, className = 'number-link'): string {
  const project = projects.find((p) => p.slug === slug) as { caseStudy?: { numberLinks?: NumberLink[] } } | undefined;
  const links = [...(project?.caseStudy?.numberLinks ?? [])].sort((a, b) => b.match.length - a.match.length);
  if (links.length === 0) return escapeHtml(text);

  let out = '';
  let rest = text;
  while (rest.length > 0) {
    let best: { index: number; link: NumberLink } | null = null;
    for (const link of links) {
      const index = rest.indexOf(link.match);
      if (index === -1) continue;
      if (!best || index < best.index) best = { index, link };
    }
    if (!best) break;
    out += escapeHtml(rest.slice(0, best.index));
    out += `<a href="${caseHref(slug, best.link.anchor)}" class="${className}">${escapeHtml(best.link.match)}</a>`;
    rest = rest.slice(best.index + best.link.match.length);
  }
  return out + escapeHtml(rest);
}
