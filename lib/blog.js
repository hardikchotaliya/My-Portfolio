// Blog cards come from the Hashnode RSS feed, with a committed list behind it.
//
//   - Posts in the feed that the committed list does not know are new: they go
//     first, newest first.
//   - Posts in both keep their place and local image from the committed list
//     and take their title and description from the feed.
//   - Posts only in the committed list (the feed carries the latest 20) stay.
//   - The pinned article is moved to the front, whatever the dates say.
//
// If the feed cannot be read while the site is being built, the committed list
// is used and the build goes on. See getBlogPosts for what happens later.
import fallbackPosts from '../data/blog-fallback.json';

export const BLOG_URL = 'https://hardikchotaliya.hashnode.dev';
export const FEED_URL = `${BLOG_URL}/rss.xml`;
export const PINNED_LINK = `${BLOG_URL}/i-let-ai-write-my-e2e-tests-for-30-days-an-honest-verdict-from-a-qa-lead`;

// The only remote image host allowed in next.config.js.
const IMAGE_HOST = 'https://cdn.hashnode.com/';
const FEED_TIMEOUT_MS = 5000;

const key = (link) => link.replace(/\/+$/, '').toLowerCase();

const isRemote = (image) => typeof image === 'string' && !image.startsWith('/');

function text(raw) {
  const cdata = raw.match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/);
  if (cdata) return cdata[1].trim();
  return raw
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .trim();
}

function field(item, tag) {
  const match = item.match(
    new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`)
  );
  return match ? text(match[1]) : '';
}

// Reads an RSS 2.0 document into [{ title, description, link, image }].
// Items without a title, or whose link is not on the blog, are dropped.
export function parseFeed(xml) {
  return xml
    .replace(/<content:encoded>[\s\S]*?<\/content:encoded>/g, '')
    .split('<item>')
    .slice(1)
    .map((chunk) => {
      const item = chunk.split('</item>')[0];
      const cover = (item.match(/<enclosure[^>]*\surl="([^"]+)"/) || [])[1];
      return {
        title: field(item, 'title'),
        description: field(item, 'description'),
        link: field(item, 'link'),
        image: cover && cover.startsWith(IMAGE_HOST) ? cover : null,
      };
    })
    .filter((post) => post.title && post.link.startsWith(`${BLOG_URL}/`));
}

// Merges feed posts into the committed list and puts the pinned article first.
export function mergePosts(feedPosts, committed = fallbackPosts) {
  const known = new Set(committed.map((post) => key(post.link)));
  const fromFeed = new Map(feedPosts.map((post) => [key(post.link), post]));

  const fresh = feedPosts.filter((post) => !known.has(key(post.link)));
  const kept = committed.map((post) => {
    const live = fromFeed.get(key(post.link));
    return live
      ? { ...post, title: live.title, description: live.description }
      : post;
  });

  const posts = [...fresh, ...kept].map((post) => ({
    title: post.title,
    description: post.description || '',
    link: post.link,
    image: post.image || null,
  }));

  const pinnedAt = posts.findIndex((post) => key(post.link) === key(PINNED_LINK));
  if (pinnedAt > 0) posts.unshift(...posts.splice(pinnedAt, 1));
  return posts;
}

async function fetchFeed(fetchImpl) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FEED_TIMEOUT_MS);
  try {
    const response = await fetchImpl(FEED_URL, { signal: controller.signal });
    if (!response.ok) throw new Error(`feed answered ${response.status}`);
    const posts = parseFeed(await response.text());
    if (posts.length === 0) throw new Error('feed has no readable posts');
    return posts;
  } finally {
    clearTimeout(timer);
  }
}

// The list of posts for the page.
//
// BLOG_FEED=off: no request to Hashnode at all. The committed list is used and
// covers that live on Hashnode's CDN are left out. CI builds this way.
//
// keepLastGood=false (the build): an unreachable feed falls back to the
// committed list, so the build never fails because Hashnode is down.
// keepLastGood=true (a re-render of the running site): the error is thrown, and
// Next keeps serving the last page it rendered successfully and tries again on
// a later request. That is better than swapping a good list for an older one.
export async function getBlogPosts({
  fetchImpl = fetch,
  keepLastGood = false,
} = {}) {
  if (process.env.BLOG_FEED === 'off') {
    return mergePosts([]).map((post) =>
      isRemote(post.image) ? { ...post, image: null } : post
    );
  }
  try {
    return mergePosts(await fetchFeed(fetchImpl));
  } catch (error) {
    if (keepLastGood) throw error;
    console.warn(
      `Blog feed unavailable (${error.message}); using data/blog-fallback.json.`
    );
    return mergePosts([]);
  }
}
