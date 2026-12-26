<h1 align="center">Hardik Chotaliya | QA Automation Architect & Team Lead</h1>

I build the test systems behind a 24+ country e-commerce storefront, and I verify the AI that now writes a growing share of its tests.

**Stack:** Playwright · TypeScript · Node.js · n8n · LLM validation pipelines · CI/CD

Live site: [hardikchotaliya.vercel.app](https://hardikchotaliya.vercel.app/)

## What is on the site

- **About**: who I am and what I work on now.
- **What I do**: QA automation architecture, AI-assisted QA and LLM output validation, team leadership and release governance.
- **Skills**: what I use today, and what I used earlier.
- **Case studies**: the Playwright migration, the LLM-validation pipeline and the CI/CD rework, each as problem, what I built, result.
- **Blog**: articles from [hardikchotaliya.hashnode.dev](https://hardikchotaliya.hashnode.dev/), read from its RSS feed.
- **Certificates**
- **Contact**

## Where the copy lives

The role, one-liner, stack line and About text are defined once in [`lib/profile.js`](lib/profile.js). The hero, `<title>`, meta description, og tags, social links and the schema.org data for search engines all read from it. The "N+ years" figure is computed there from a career start of October 2015; it is not typed anywhere.

The case studies and their figures are at the top of [`components/caseStudies/CaseStudies.jsx`](components/caseStudies/CaseStudies.jsx). Every number there is one I supplied; none is estimated.

## How the blog cards stay current

`lib/blog.js` reads the blog's RSS feed when the site is built, and again at most once an hour while it is running, so a new post appears without a redeploy. The pinned article is always the first card.

- If the feed cannot be reached during a build, the committed list in `data/blog-fallback.json` is used and the build goes on.
- If it cannot be reached later, the site keeps showing the last list it loaded.
- The feed carries the latest 20 posts. Older posts are shown from `data/blog-fallback.json`, which also maps posts to local cover images in `public/imgs`.
- To pin a different article, change `PINNED_LINK` in `lib/blog.js`.

## Certificates

The list is at the top of `components/certificates/Certificates.jsx`. Adding a certificate is one line: name, issuer, year and an image in `public/imgs`. `featured: true` puts it in the large row at the top, which fits three. Clicking a certificate enlarges it.

## Link preview

`public/og-image.jpg` is the picture LinkedIn, WhatsApp and Slack show when the site's link is shared. It is a drawing of the name, role and stack from `lib/profile.js`: if one of those changes, the picture has to be redone. LinkedIn keeps an old preview for about a week; its [Post Inspector](https://www.linkedin.com/post-inspector/) refreshes it.

## Site icon

The "H" and dot from the header. `public/favicon.ico` and `public/icon.svg` are for browser tabs, `public/apple-touch-icon.png` is for iPhones and iPads, and the `public/icon-*.png` files are listed in `public/manifest.json`.

## Service worker

The site used to register a caching service worker. It no longer does. `public/sw.js` is a small replacement that removes the old worker and its caches from browsers that still have it. Leave that file where it is.

## Built with

- Next.js 15 (pages router) and React 18
- Tailwind CSS 3
- Plain JavaScript

## Run it locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # production build
npm start       # serve the production build
```

## Smoke test

One Playwright spec, `tests/smoke.spec.js`, checks the built site in Chromium: the role in the title, og:title and hero; one main heading and no skipped heading level; the link preview, schema.org data and sitemap; no outdated wording in the source or the page; each certificate shown once, and enlarged on click; every menu link stopping with its section title in view; the pinned article first; three case studies; `/Test` gone; every internal link and anchor resolving. It blocks any request to another host and never submits the contact form.

```bash
npx playwright install chromium   # once
BLOG_FEED=off npm run build       # build from the committed blog list, no call to Hashnode
npm run test:smoke
```

GitHub Actions runs the same steps on every pull request (`.github/workflows/smoke.yml`) and uploads the HTML report and traces if the spec fails.

## Find me

[LinkedIn](https://www.linkedin.com/in/hardikchotaliya/) · [GitHub](https://github.com/hardikchotaliya) · [Hashnode](https://hardikchotaliya.hashnode.dev/) · [YouTube](https://www.youtube.com/@HardikChotaliyaOfficial)

## Credit

Template by [Hadil Ben Abdallah](https://github.com/Hadil-Ben-Abdallah/My-Portfolio).
