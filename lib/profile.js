// Single source of truth for positioning copy.
// The hero, <title>, meta description, og tags and the About section all read
// from here. Change the wording in this file, not in the components.

// Career start: October 2015. Every "N+ years" on the site is derived from this.
const CAREER_START = { year: 2015, month: 10 };

// Whole years since the career start. UTC, so the server that renders the page
// and the reader's browser cannot disagree about the month.
export function yearsOfExperience(now = new Date()) {
  const months =
    (now.getUTCFullYear() - CAREER_START.year) * 12 +
    (now.getUTCMonth() + 1 - CAREER_START.month);
  return Math.floor(months / 12);
}

export const experienceLabel = (years) => `${years}+ years`;

export const profile = {
  name: 'Hardik Chotaliya',
  role: 'QA Automation Architect & Team Lead',
  oneLiner:
    'I build the test systems behind a 24+ country e-commerce storefront, and I verify the AI that now writes a growing share of its tests.',
  stack: [
    'Playwright',
    'TypeScript',
    'Node.js',
    'n8n',
    'LLM validation pipelines',
    'CI/CD',
  ],
  officialTitle: 'Lead Quality Engineer',
  employer: 'Cimpress India (National Pen)',
  email: 'hardikchotaliya26@gmail.com',
  url: 'https://hardikchotaliya.vercel.app/',
  links: {
    linkedin: 'https://www.linkedin.com/in/hardikchotaliya/',
    github: 'https://github.com/hardikchotaliya',
    hashnode: 'https://hardikchotaliya.hashnode.dev/',
    youtube: 'https://www.youtube.com/@HardikChotaliyaOfficial',
  },
};

export const stackLine = profile.stack.join(' · ');

export const pageTitle = `${profile.name} | ${profile.role}`;

export const metaDescription = `${profile.role}. ${profile.oneLiner}`;

const absolute = (path) => new URL(path, profile.url).href;

// The picture shown when the site's link is shared. It is a drawing of the
// name, role and stack above: if one of those changes, redo the picture.
export const linkPreview = {
  image: absolute('/og-image.jpg'),
  width: 1200,
  height: 630,
  alt: `${profile.name}, ${profile.role}`,
};

// Tells search engines whose site this is and which profiles are the same
// person (https://schema.org/Person). Public facts only: no phone number,
// address or date of birth.
export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: profile.url,
  image: absolute('/imgs/hardik-chotaliya.png'),
  description: metaDescription,
  jobTitle: profile.officialTitle,
  worksFor: { '@type': 'Organization', name: profile.employer },
  knowsAbout: profile.stack,
  sameAs: Object.values(profile.links),
};

export const metaKeywords = [
  profile.name,
  'QA Automation Architect',
  'QA Team Lead',
  profile.officialTitle,
  ...profile.stack,
  'test automation',
  'AI-assisted QA',
  'e-commerce QA',
].join(', ');

export const aboutText = (years) =>
  `${experienceLabel(
    years
  )} in QA; at Cimpress (National Pen) since 2019, where I lead a team of quality engineers and own the automation architecture for a 24+ country storefront. I took one UI suite through three frameworks (Protractor, WebdriverIO, then Playwright + TypeScript) and built an LLM-validation pipeline on n8n for catalog content. My focus now: deciding what is worth testing, checking AI-written tests and LLM outputs before anyone trusts them, and making release go/no-go calls that hold up in production.`;
