// Bio-link page data (/hi): the page social bios (Instagram, etc.) point at.
// Edit THIS file to add, reorder, or rename links; the page renders from it.
// Spec: the locked link-tree entry design (bands run Social, Work, Making).
//
// Copy rule: sublabels reuse lines already on the site or plain handles. The
// bio is Anthony's own wording from the locked spec; do not paraphrase it.

// Monochrome line icons: inner SVG markup for a 24x24 viewBox, drawn with
// stroke="currentColor" by the page. No fills, no brand colors.
export const icons = {
  instagram:
    '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.2 6.8h.01"/>',
  github:
    '<path d="M9 19c-4 1.2-4-2.2-5.6-2.6M18 21v-3.3c0-1 .1-1.5-.5-2.1 2.4-.3 4.8-1.2 4.8-5.3 0-1.2-.4-2.1-1.1-2.9.3-.9.3-1.9-.1-2.8 0 0-.9-.3-3 1.1a10 10 0 0 0-5.2 0C5.9 3 5 3.3 5 3.3c-.4.9-.4 1.9-.1 2.8-.7.8-1.1 1.7-1.1 2.9 0 4.1 2.4 5 4.8 5.3-.4.4-.5.9-.5 1.5V21"/>',
  linkedin:
    '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7.5 10.5v6M7.5 7.5h.01M11.5 16.5v-3.5a2.25 2.25 0 0 1 4.5 0v3.5M11.5 10.5v6"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
  work: '<path d="M4 19V9m5 10V5m5 14v-6m5 6V8"/>',
  market:
    '<path d="M4 9.5 5.5 4h13L20 9.5M4 9.5h16M4 9.5V20h16V9.5M9 20v-5.5h6V20"/>',
  metis:
    '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2"/>',
  library:
    '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM20 18v3H6.5A2.5 2.5 0 0 1 4 18.5"/>',
  writing: '<path d="M12 20h9M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/>',
} as const;

export type IconName = keyof typeof icons;

export interface HubLink {
  label: string;
  sublabel?: string;
  href: string;
  icon: IconName;
  external?: boolean;
  // The gate into the full portfolio: rendered as the heaviest card on the page.
  gate?: boolean;
}

export interface LinkBand {
  label: string;
  links: HubLink[];
}

// Anthony's own wording (locked 2026-07-25). Keep the exact punctuation.
export const bio =
  "Half consultant, half engineer; and convinced there's a better way to live: so I'm building it, offloading the busywork to AI so I'm free for the moments that matter.";

// Quick icon row under the bio.
export const socials: { label: string; href: string; icon: IconName }[] = [
  { label: 'Instagram', href: 'https://instagram.com/lifeofabusa', icon: 'instagram' },
  { label: 'GitHub', href: 'https://github.com/anthonyabusa', icon: 'github' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/anthonyabusa', icon: 'linkedin' },
  { label: 'Email', href: 'mailto:anthonyabusa@gmail.com', icon: 'email' },
];

// The stacked cards, in the locked order: Social, then Work, then Making.
export const linkBands: LinkBand[] = [
  {
    label: 'Social',
    links: [
      {
        label: 'Instagram',
        sublabel: '@Lifeofabusa',
        href: 'https://instagram.com/lifeofabusa',
        icon: 'instagram',
        external: true,
      },
    ],
  },
  {
    label: 'Work',
    links: [
      {
        label: 'See my work',
        sublabel: 'The whole portfolio and story',
        href: '/',
        icon: 'work',
        gate: true,
      },
      {
        label: 'Navore Market',
        sublabel: 'A USDA-backed local food marketplace in San Diego',
        href: '/experience/navore-market-aggtech-startup',
        icon: 'market',
      },
      {
        label: 'LinkedIn',
        sublabel: '/in/anthonyabusa',
        href: 'https://linkedin.com/in/anthonyabusa',
        icon: 'linkedin',
        external: true,
      },
    ],
  },
  {
    label: 'Making',
    links: [
      {
        label: 'Metis',
        sublabel: 'A personal AI operating system',
        href: '/projects/personal-ai-operations-system',
        icon: 'metis',
      },
      {
        label: 'Library',
        sublabel: "What I've read, what I'm reading, and what's next",
        href: '/library',
        icon: 'library',
      },
      {
        label: 'Blog',
        sublabel: 'Essays on building systems in public',
        href: '/blog',
        icon: 'writing',
      },
    ],
  },
];

// Closing contact card.
export const contactLink: HubLink = {
  label: 'Get in touch',
  sublabel: 'Start a conversation',
  href: 'mailto:anthonyabusa@gmail.com',
  icon: 'email',
};
