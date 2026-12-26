import '@/styles/globals.css';
import { Montserrat, Rubik } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';

const montserrat = Rubik({
  subsets: ['latin'],
  display: 'swap',
  fallback: ['system-ui', 'arial'],
  preload: false,
});
import { ThemeProvider } from '@/context/ContextProvider';
import {
  linkPreview,
  metaDescription,
  metaKeywords,
  pageTitle,
  profile,
} from '@/lib/profile';
import { useEffect } from 'react';
import Head from 'next/head';
export default function MyApp({ Component, pageProps }) {
  useEffect(() => {
    // This site no longer uses a service worker. Browsers that visited an
    // earlier version still have one. Ask each to fetch /sw.js now: the file
    // there replaces the old worker, deletes its caches and unregisters
    // itself. If /sw.js cannot be fetched, unregister the old worker directly.
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .getRegistrations()
        .then((registrations) =>
          registrations.forEach((registration) =>
            registration.update().catch(() => registration.unregister())
          )
        )
        .catch(() => {});
    }
    if ('caches' in window) {
      caches
        .keys()
        .then((keys) => keys.forEach((key) => caches.delete(key)))
        .catch(() => {});
    }
  }, []);
  return (
    <>
      <Head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#f0f0ff" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        ></meta>
        <meta charSet="UTF-8" />
        <meta name="description" content={metaDescription} />
        <meta name="copyright" content={profile.name} />
        <meta name="keywords" content={metaKeywords} />
        <meta name="author" content={profile.name} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={profile.url} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={profile.name} />
        <meta property="og:image" content={linkPreview.image} />
        <meta property="og:image:width" content={linkPreview.width} />
        <meta property="og:image:height" content={linkPreview.height} />
        <meta property="og:image:alt" content={linkPreview.alt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="robots" content="all" />
        {/* Proves to Google Search Console who owns the site. Keep it: Google
            checks again from time to time and drops access if it is gone. */}
        <meta
          name="google-site-verification"
          content="pRhqamSkzNJeK6VFZvy16Q-U69TrP4jknGQDNe7buGM"
        />
      </Head>
      <style jsx global>{`
        html {
          font-family: ${montserrat.style.fontFamily};
        }
      `}</style>
      <ThemeProvider>
        <Component {...pageProps} />
        <Analytics mode="production" />
      </ThemeProvider>
    </>
  );
}
