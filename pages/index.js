import { Animation } from '@/components/Hero/Animation';
import HeroSection from '@/components/Hero/HeroSection';
import Skills from '@/components/Skills/Skills';
import About from '@/components/about/About';
import ContactMe from '@/components/contact/ContactMe';
import Footer from '@/components/footer/Footer';
import Offer from '@/components/offer/Offer';
import Services from '@/components/services/Services';
import Certificates from './../components/certificates/Certificates';
import Blog from '@/components/blog/Blog';
import CaseStudies from '@/components/caseStudies/CaseStudies';
import Head from 'next/head';
import { useEffect, useState } from 'react';
import {
  pageTitle,
  personSchema,
  profile,
  yearsOfExperience,
} from '@/lib/profile';
import { getBlogPosts } from '@/lib/blog';

// The year count and the blog posts are computed on the server and handed down
// as props, so the HTML and the hydrated page always agree. The page is
// re-rendered at most once an hour: a new post on the blog, or the next
// "N+ years", shows up without a redeploy.
export async function getStaticProps() {
  // During the build a feed failure falls back to the committed list. On the
  // running site a failure keeps the last good page instead (see lib/blog.js).
  const building = process.env.NEXT_PHASE === 'phase-production-build';
  const production = process.env.NODE_ENV === 'production';
  return {
    props: {
      years: yearsOfExperience(),
      posts: await getBlogPosts({ keepLastGood: production && !building }),
    },
    revalidate: 3600,
  };
}

export default function Home({ years, posts }) {
  const [showScroller, setShowScroller] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 1600) {
        setShowScroller(true);
      } else {
        setShowScroller(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollerStyle = {
    padding: '10px',
    position: 'fixed',
    bottom: '50px',
    right: '15px',
    fontWeight: 'bold',
    color: '#fff',
    fontSize: '24px',
    border: 'none',
    display: showScroller ? 'block' : 'none',
    background: 'primary',
  };

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <link rel="canonical" href={profile.url} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </Head>

      <Animation />
      <HeroSection years={years} />

      <div className="relative container mx-auto sm:col-span-12 flex flex-col items-center justify-center align-middle">
        <div className="mt-16">
          <About years={years} />
        </div>
        <div className="mt-16">
          <Services />
        </div>
        <div className="mt-16">
          <Skills />
        </div>
        <div className="mt-16">
          <CaseStudies />
        </div>
        <div className="mt-16">
          <Blog posts={posts} />
        </div>
        <div className="mt-16 w-full">
          <Certificates />
        </div>
        <Offer />
        <div className="mt-16">
          <ContactMe />
        </div>
        <div className="mt-16">
          <Footer />
        </div>
      </div>

      <button
        className="bg-primary rounded-full"
        style={scrollerStyle}
        onClick={scrollToTop}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          className="text-white w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </button>
    </>
  );
}
