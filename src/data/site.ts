// Contact links used by the header, footer and page CTAs.
export const links = {
  email: 'mailto:me@svenni.dev',
  cv: '#', // [TODO: add the PDF to public/]
  github: 'https://github.com/svennif',
  linkedin: 'https://www.linkedin.com/in/sven-ingar-frantzen-45bb26161/',
};

// Shows the "Open to roles" pill on the homepage.
export const available = true;

export interface ExperienceItem {
  period: string;
  title: string;
  summary?: string;
}

export const experience: ExperienceItem[] = [
  {
    period: '[2025] — now',
    title: 'Shopify Developer · BIBS',
    summary: 'Owns the custom Shopify theme for bibsworld.com. [One line on scope and a result.]',
  },
  {
    period: '2022 — 2025',
    title: 'Integration Specialist · Clerk.io',
    summary: 'Scoped, built and debugged search and recommendation installs on merchant storefronts across four commerce platforms.',
  },
  {
    period: '2021 — [2022]',
    title: '[Role] · [Company]',
    summary: '[First commerce role — one line.]',
  },
  {
    period: '[Year]',
    title: 'BSc Frontend Development · University of Bergen',
  },
];
