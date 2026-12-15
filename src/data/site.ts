// Contact links used by the header, footer and page CTAs.
export const links = {
  email: 'mailto:me@svenni.dev',
  github: 'https://github.com/svennif',
  linkedin: 'https://www.linkedin.com/in/sven-ingar-frantzen-45bb26161/',
};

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
    period: '2022',
    title: 'IT Consultant · FRONT Software',
    summary: 'Project management, customer service and UX design for Ageto, a digital platform for internal control, and trained new employees on the system.',
  },
  {
    period: '2019 — 2021',
    title: 'Higher Professional Degree, Frontend Development · Noroff',
  },
  {
    period: '2015 — 2018',
    title: 'Bachelor’s in New Media · University of Bergen',
  },
];
