// @ts-check
// Smoke spec for the acceptance criteria of the site.
// Chromium only, against a production build, no retries, no form submission.
// Every request to a host other than the local server is blocked and counted;
// each test fails if the page tried to make one.
import { test, expect } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '..');

const FORBIDDEN = [
  'Automation Test Engineer',
  'Available for work',
  'Under Construction',
  '10 Years',
  'specalize',
  'bussiness',
  'web3',
  'freelancer',
];

const ROLE = 'QA Automation Architect';

const PINNED_ARTICLE =
  'https://hardikchotaliya.hashnode.dev/i-let-ai-write-my-e2e-tests-for-30-days-an-honest-verdict-from-a-qa-lead';

/** Returns the forbidden strings found in `text`, ignoring case. */
function forbiddenIn(text) {
  const haystack = text.toLowerCase();
  return FORBIDDEN.filter((needle) => haystack.includes(needle.toLowerCase()));
}

/** @type {string[]} */
let externalRequests;

test.beforeEach(async ({ context, baseURL }) => {
  externalRequests = [];
  const localHost = new URL(baseURL ?? '').host;
  await context.route('**/*', (route) => {
    const url = route.request().url();
    if (new URL(url).host === localHost) return route.continue();
    externalRequests.push(url);
    return route.abort();
  });
});

test.afterEach(() => {
  expect(externalRequests, 'requests to other hosts').toEqual([]);
});

test('forbidden strings are absent from the source', () => {
  // Every file git knows about or would add, minus images, the lockfile and
  // this folder (which has to spell the strings out).
  const files = execFileSync(
    'git',
    ['ls-files', '-z', '--cached', '--others', '--exclude-standard'],
    { cwd: ROOT, encoding: 'utf8' }
  )
    .split('\0')
    .filter(Boolean)
    .filter((file) => !file.startsWith('tests/'))
    .filter((file) => file !== 'package-lock.json')
    .filter((file) => !/\.(png|jpe?g|gif|ico|webp|svg)$/i.test(file))
    .filter((file) => fs.existsSync(path.join(ROOT, file)));

  expect(files.length).toBeGreaterThan(20);

  const hits = files.flatMap((file) =>
    forbiddenIn(fs.readFileSync(path.join(ROOT, file), 'utf8')).map(
      (found) => `${file}: "${found}"`
    )
  );
  expect(hits).toEqual([]);
});

test('forbidden strings are absent from the rendered HTML', async ({
  page,
  request,
}) => {
  const served = await request.get('/');
  expect(served.status()).toBe(200);
  expect(forbiddenIn(await served.text()), 'served HTML').toEqual([]);

  await page.goto('/');
  expect(forbiddenIn(await page.content()), 'rendered DOM').toEqual([]);
});

test('title, og:title and the hero carry the role', async ({ page }) => {
  /** @type {string[]} */
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/');

  await expect(page).toHaveTitle(new RegExp(ROLE));
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    'content',
    new RegExp(ROLE)
  );
  await expect(page.locator('#home')).toContainText(ROLE);
  expect(pageErrors, 'uncaught errors on load').toEqual([]);
});

test('one main heading, and no heading level is skipped', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText(ROLE);

  const levels = await page
    .locator('h1, h2, h3, h4, h5, h6')
    .evaluateAll((headings) => headings.map((h) => Number(h.tagName[1])));
  expect(levels[0], 'the page starts with its h1').toBe(1);
  levels.slice(1).forEach((level, i) => {
    expect(level, `heading ${i + 2}`).toBeLessThanOrEqual(levels[i] + 1);
  });
});

test('a shared link has a preview picture and search engines get the facts', async ({
  page,
  request,
}) => {
  await page.goto('/');
  const content = (/** @type {string} */ property) =>
    page.locator(`meta[property="${property}"]`).getAttribute('content');

  // The tags hold the public address; fetch the same file from this build.
  const site = (await content('og:url')) ?? '';
  const image = new URL((await content('og:image')) ?? '');
  expect(image.origin).toBe(new URL(site).origin);
  const picture = await request.get(image.pathname);
  expect(picture.status()).toBe(200);
  expect(picture.headers()['content-type']).toBe('image/jpeg');
  // WhatsApp may skip a large picture.
  expect((await picture.body()).length).toBeLessThan(300_000);
  const size = await page.evaluate(async (src) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    return [String(img.naturalWidth), String(img.naturalHeight)];
  }, image.pathname);
  expect(size).toEqual([
    await content('og:image:width'),
    await content('og:image:height'),
  ]);

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    site
  );
  const person = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ??
      ''
  );
  expect(person).toMatchObject({ '@type': 'Person', url: site });
  // Contact and personal details stay out of the machine-readable data.
  for (const key of ['telephone', 'address', 'birthDate', 'email']) {
    expect(person).not.toHaveProperty(key);
  }

  // Google reads this from the HTML the server sends, without running scripts.
  const html = await (await request.get('/')).text();
  expect(html).toMatch(
    /<meta name="google-site-verification" content="[\w-]+"/
  );

  const sitemap = await (await request.get('/sitemap.xml')).text();
  const sitemapError = await page.evaluate(
    (xml) =>
      new DOMParser()
        .parseFromString(xml, 'application/xml')
        .querySelector('parsererror')?.textContent ?? null,
    sitemap
  );
  expect(sitemapError, 'sitemap.xml is valid XML').toBeNull();
  expect(sitemap).toContain(`<loc>${site}</loc>`);
});

test('each certificate image appears exactly once', async ({ page }) => {
  await page.goto('/');

  // next/image rewrites src to /_next/image?url=<original>; compare originals.
  const original = (/** @type {string | null} */ src) => {
    const url = new URL(src ?? '', 'http://localhost');
    return url.searchParams.get('url') ?? url.pathname;
  };

  const certificates = page.locator('#certificates img');
  await expect(certificates).not.toHaveCount(0);

  const sources = (
    await certificates.evaluateAll((images) =>
      images.map((image) => image.getAttribute('src'))
    )
  ).map(original);
  const everyImage = (
    await page
      .locator('img')
      .evaluateAll((images) => images.map((image) => image.getAttribute('src')))
  ).map(original);

  for (const source of sources) {
    expect(
      everyImage.filter((candidate) => candidate === source),
      `${source} in the DOM`
    ).toHaveLength(1);
  }

  // Alt text is "name, issuer, year", without the year where the certificate
  // does not show one.
  for (const alt of await certificates.evaluateAll((images) =>
    images.map((image) => image.getAttribute('alt'))
  )) {
    expect(alt).toMatch(/^[^,]+, [^,]+(, (19|20)\d{2})?$/);
  }
});

test('a certificate can be enlarged, stepped through and closed', async ({
  page,
}) => {
  await page.goto('/');
  const cards = page.locator('#certificates li button');
  const alts = await page
    .locator('#certificates li img')
    .evaluateAll((images) => images.map((image) => image.getAttribute('alt')));
  const enlarged = page.locator('#certificates dialog img');

  await cards.first().click();
  await expect(enlarged).toHaveAttribute('alt', alts[0] ?? '');
  await page.keyboard.press('ArrowRight');
  await expect(enlarged).toHaveAttribute('alt', alts[1] ?? '');
  await page.keyboard.press('Escape');
  await expect(enlarged).toHaveCount(0);
  await expect(cards.first()).toBeFocused();
});

test('each menu link shows its section title below the menu bar', async ({
  page,
}) => {
  await page.goto('/');
  // Jump instead of gliding, so a title is never measured on its way past.
  await page.addStyleTag({
    content: 'html { scroll-behavior: auto !important; }',
  });

  const titles = {
    About: 'About Me',
    'What I do': 'What I do',
    Skills: 'My Skills',
    'Case studies': 'Case studies',
    Blog: 'Blog',
    Certificates: 'Certificates',
    Contact: 'Contact me',
  };
  const menu = page.locator('nav');
  for (const [link, title] of Object.entries(titles)) {
    await menu.getByRole('link', { name: link, exact: true }).click();
    const heading = page.locator('.maingeader', {
      hasText: new RegExp(`^${title}$`),
    });
    await expect(heading, `title after clicking ${link}`).toBeInViewport({
      ratio: 1,
    });
    const menuBox = await menu.boundingBox();
    const titleBox = await heading.boundingBox();
    expect(
      titleBox?.y,
      `${link}: the title starts below the menu bar`
    ).toBeGreaterThanOrEqual((menuBox?.y ?? 0) + (menuBox?.height ?? 0));
  }
});

test('the first blog card links to the pinned article', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#blog a').first()).toHaveAttribute(
    'href',
    PINNED_ARTICLE
  );
});

test('three case studies, each with problem, what I built, result', async ({
  page,
}) => {
  await page.goto('/');
  const studies = page.locator('#case-studies article');
  await expect(studies).toHaveCount(3);
  for (const study of await studies.all()) {
    await expect(study.locator('dt')).toHaveText([
      'Problem',
      'What I built',
      'Result',
    ]);
    for (const text of await study.locator('dd').allInnerTexts()) {
      expect(text.trim()).not.toBe('');
    }
  }
});

test('/Test returns 404', async ({ request }) => {
  const response = await request.get('/Test');
  expect(response.status()).toBe(404);
});

test('every internal link and anchor resolves', async ({
  page,
  request,
  baseURL,
}) => {
  await page.goto('/');
  const origin = new URL(baseURL ?? '').origin;

  const hrefs = await page
    .locator(
      'a[href], link[rel="manifest"], link[rel="icon"], link[rel="apple-touch-icon"]'
    )
    .evaluateAll((elements) => elements.map((el) => el.getAttribute('href')));

  const internal = [...new Set(hrefs)]
    .map((href) => new URL(href ?? '', `${origin}/`))
    .filter((url) => url.origin === origin);

  expect(internal.length).toBeGreaterThan(5);

  for (const url of internal) {
    const response = await request.get(url.pathname);
    expect(response.status(), `GET ${url.pathname}`).toBe(200);

    if (url.hash && url.pathname === '/') {
      const id = decodeURIComponent(url.hash.slice(1));
      await expect(
        page.locator(`[id="${id}"]`),
        `anchor ${url.hash}`
      ).toHaveCount(1);
    }
  }
});
