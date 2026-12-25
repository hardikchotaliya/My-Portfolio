module.exports = {
  reactStrictMode: true,
  images: {
    // Cover images of blog posts that have no local copy in public/imgs are
    // served from Hashnode's CDN. See lib/blog.js.
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.hashnode.com' }],
  },
};
