/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * NEXOVIAN — ABOUT THE FOUNDER (/about-the-founder)
 * Editorial founder profile for Samukelo Sandile Masuku with Google Knowledge Panel
 * Schema.org Person structured data (JSON-LD).
 */

import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLearning } from '../../context/LearningContext';
import { useAuth } from '../../context/AuthContext';

const CANONICAL_URL = 'https://www.nexovian.group/about-the-founder';
const PAGE_TITLE = 'About The Founder — Samukelo Sandile Masuku | NEXOVIAN';
const PAGE_DESCRIPTION =
  'Read the story of Samukelo Sandile Masuku, born in 2000 in Mkhuhlu, Legogwe (Oakley), Mpumalanga, alumnus of Mogoroshi High School, and founder of NEXOVIAN.';
const HERO_IMAGE_SRC = '/assets/aistudio/IMG-20261222-WA1237_ea5e14c0.jpg';
const HERO_IMAGE_ABSOLUTE_URL = 'https://www.nexovian.group/assets/aistudio/IMG-20261222-WA1237_ea5e14c0.jpg';

const PERSON_SCHEMA_JSON = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://www.nexovian.group/about-the-founder#samukelo-sandile-masuku',
  name: 'Samukelo Sandile Masuku',
  image: HERO_IMAGE_ABSOLUTE_URL,
  birthDate: '2000',
  jobTitle: 'Founder',
  homeLocation: {
    '@type': 'Place',
    name: 'Mkhuhlu, Legogwe (Oakley), Mpumalanga, South Africa'
  },
  nationality: {
    '@type': 'Country',
    name: 'South Africa'
  },
  alumniOf: {
    '@type': 'EducationalOrganization',
    name: 'Mogoroshi High School'
  },
  worksFor: {
    '@type': 'Organization',
    name: 'NEXOVIAN',
    url: 'https://www.nexovian.group'
  },
  affiliation: {
    '@type': 'Organization',
    name: 'NEXOVIAN',
    url: 'https://www.nexovian.group'
  },
  url: CANONICAL_URL,
  description:
    'Founder of NEXOVIAN, a South African learning platform built in Mpumalanga that explains everything in English and across all 11 official languages so learners truly understand.'
});

const FOUNDER_FACTS: Array<{ label: string; value: string }> = [
  { label: 'Founder', value: 'Samukelo Sandile Masuku' },
  { label: 'Born', value: '2000 (Age 26)' },
  { label: 'Hometown', value: 'Mkhuhlu, Legogwe (Oakley), Mpumalanga' },
  { label: 'High School', value: 'Mogoroshi High School' },
  { label: 'Company', value: 'NEXOVIAN — the brain that grows with you' },
  { label: 'Languages', value: 'All 11 Official South African Languages' }
];

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): () => void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  const existed = Boolean(el);
  const prevContent = el?.getAttribute('content') ?? null;

  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);

  return () => {
    if (!el) return;
    if (existed && prevContent !== null) {
      el.setAttribute('content', prevContent);
    } else if (!existed) {
      el.remove();
    }
  };
}

export const AboutFounderPage: React.FC = () => {
  const { setCurrentTab } = useLearning();
  const { isAuthenticated } = useAuth();
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    window.scrollTo({ top: 0, behavior: 'auto' });

    const prevTitle = document.title;
    document.title = PAGE_TITLE;

    const cleanups: Array<() => void> = [
      upsertMetaTag('name', 'description', PAGE_DESCRIPTION),
      upsertMetaTag('property', 'og:type', 'profile'),
      upsertMetaTag('property', 'og:url', CANONICAL_URL),
      upsertMetaTag('property', 'og:title', PAGE_TITLE),
      upsertMetaTag('property', 'og:description', PAGE_DESCRIPTION),
      upsertMetaTag('property', 'og:image', HERO_IMAGE_ABSOLUTE_URL),
      upsertMetaTag('name', 'twitter:card', 'summary_large_image'),
      upsertMetaTag('name', 'twitter:title', PAGE_TITLE),
      upsertMetaTag('name', 'twitter:description', PAGE_DESCRIPTION),
      upsertMetaTag('name', 'twitter:image', HERO_IMAGE_ABSOLUTE_URL)
    ];

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const canonicalExisted = Boolean(canonical);
    const prevCanonicalHref = canonical?.getAttribute('href') ?? null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', CANONICAL_URL);

    const existingSchema = document.getElementById('founder-person-schema');
    if (existingSchema) existingSchema.remove();
    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.id = 'founder-person-schema';
    schemaScript.textContent = PERSON_SCHEMA_JSON;
    document.head.appendChild(schemaScript);

    return () => {
      document.title = prevTitle;
      cleanups.forEach((fn) => fn());
      if (canonical) {
        if (canonicalExisted && prevCanonicalHref !== null) {
          canonical.setAttribute('href', prevCanonicalHref);
        } else if (!canonicalExisted) {
          canonical.remove();
        }
      }
      schemaScript.remove();
    };
  }, []);

  const navigate = (tab: 'landing' | 'about' | 'papers' | 'home' | 'signup', path: string) => {
    setCurrentTab(tab);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrimaryAction = () => {
    if (isAuthenticated) {
      navigate('home', '/app');
      return;
    }
    if (typeof window !== 'undefined') {
      window.location.href = '/signup?next=' + encodeURIComponent('/app');
    } else {
      navigate('signup', '/signup');
    }
  };

  return (
    <div className="min-h-screen bg-[#070B14] text-[#F1F5F9] font-sans antialiased overflow-x-hidden">
      {/* 3-Zone Editorial Top Bar */}
      <header className="sticky top-0 z-30 bg-[#070B14]/92 backdrop-blur-md border-b border-white/10">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('landing', '/');
            }}
            className="font-display font-bold text-lg tracking-tight text-[#FACC15] whitespace-nowrap shrink-0"
          >
            NEXOVIAN
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm text-slate-300"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('landing', '/');
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Home
            </a>
            <a
              href="/papers"
              onClick={(e) => {
                e.preventDefault();
                navigate('papers', '/papers');
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Past Papers
            </a>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                navigate('about', '/about');
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="/about-the-founder"
              onClick={(e) => e.preventDefault()}
              aria-current="page"
              className="text-white underline underline-offset-4 decoration-[#FACC15] whitespace-nowrap shrink-0"
            >
              Founder
            </a>
          </nav>

          <button
            type="button"
            onClick={handlePrimaryAction}
            className="px-4 py-2 rounded-lg bg-[#FACC15] hover:bg-[#fbbf24] text-[#070B14] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isAuthenticated ? 'Open App' : 'Start Free Trial'}
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 md:py-20">
        {/* Editorial Hero Header */}
        <article>
          <header className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.18em] text-[#FACC15] mb-4">
              <span>About The Founder</span>
              <span aria-hidden="true" className="mx-2 text-slate-600">
                ·
              </span>
              <span className="text-slate-400">Mkhuhlu, Mpumalanga</span>
            </p>

            <h1 className="font-serif text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              Samukelo Sandile Masuku
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Founder of NEXOVIAN — the brain that grows with you.
            </p>

            <p className="mt-4 text-xs sm:text-sm text-slate-400 tabular-nums">
              <span>Born 2000</span>
              <span aria-hidden="true" className="mx-2 text-slate-600">
                ·
              </span>
              <span>Age 26</span>
              <span aria-hidden="true" className="mx-2 text-slate-600">
                ·
              </span>
              <span>Mogoroshi High School</span>
              <span aria-hidden="true" className="mx-2 text-slate-600">
                ·
              </span>
              <span>Legogwe (Oakley), South Africa</span>
            </p>
          </header>

          {/* Real Founder Portrait */}
          <figure className="mt-10 sm:mt-12 max-w-md sm:max-w-lg">
            <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-[#0E1628] border border-white/10">
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE_SRC}
                  alt="Samukelo Sandile Masuku, founder of NEXOVIAN, wearing a black NEXOVIAN cap and white NEXOVIAN shirt"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0A1324] via-[#0F1B33] to-[#1A1610] px-6 text-center">
                  <p className="font-serif text-xl sm:text-2xl text-[#FACC15]">Samukelo Sandile Masuku</p>
                  <p className="mt-2 text-xs text-slate-300">
                    Founder of NEXOVIAN · Mkhuhlu, Legogwe (Oakley), Mpumalanga
                  </p>
                </div>
              )}
            </div>
            <figcaption className="mt-3 font-serif italic text-xs sm:text-sm text-slate-400">
              Fig. 1 — Samukelo Sandile Masuku, founder of NEXOVIAN.
            </figcaption>
          </figure>

          <hr className="my-12 border-t border-white/10" />

          {/* Asymmetric 2-Column Editorial Story + Knowledge Panel Profile */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Main Story Column */}
            <section aria-labelledby="founder-story-heading" className="lg:col-span-8">
              <h2
                id="founder-story-heading"
                className="font-serif text-2xl sm:text-3xl font-medium text-white mb-6"
              >
                Why I Started NEXOVIAN
              </h2>

              <div className="max-w-2xl space-y-6 text-[16px] sm:text-[17px] leading-[1.82] text-slate-200">
                <p className="first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#FACC15]">
                  I started NEXOVIAN because I was struggling a lot with English.
                </p>

                <p>
                  At school, you must read in English. You must write in English. You must pass in English. But to truly understand, you must understand it in YOUR language.
                </p>

                <p>
                  I would sit in class, the teacher is explaining in English, and I am lost. Not because I am stupid. Because my brain thinks in my language first. I had to translate in my head, then understand, then translate back to English to write the answer. By the time I finished, the teacher had already moved on.
                </p>

                <p>
                  I know I am not the only one. There are thousands of learners in South Africa going through the same thing every day.
                </p>

                <p>
                  That is why I started NEXOVIAN. NEXOVIAN explains everything in English, but also helps you understand it in YOUR language. In all 11 official languages. So you don&apos;t just memorize - you actually understand.
                </p>

                <blockquote className="my-10 py-6 border-y border-white/15 font-serif italic text-xl sm:text-2xl leading-relaxed text-[#FACC15]">
                  Because when you understand in your language, you can answer in English. When you understand, you can pass. When you pass, you can grow.
                </blockquote>

                <p className="font-medium text-white text-lg">
                  That is NEXOVIAN - the brain that grows with you.
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10">
                <p className="font-serif text-lg text-white">Samukelo Sandile Masuku</p>
                <p className="text-xs text-slate-400 mt-1">
                  Founder, NEXOVIAN · Mkhuhlu, Legogwe (Oakley), Mpumalanga
                </p>
              </div>
            </section>

            {/* Institutional Fact Sheet Sidebar */}
            <aside aria-labelledby="founder-profile-heading" className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="border-t border-white/15 pt-6">
                <h2
                  id="founder-profile-heading"
                  className="text-xs uppercase tracking-[0.16em] text-[#FACC15] mb-4"
                >
                  Founder Profile
                </h2>

                <dl className="divide-y divide-white/10">
                  {FOUNDER_FACTS.map((fact) => (
                    <div key={fact.label} className="py-3.5">
                      <dt className="text-xs text-slate-400 mb-1">{fact.label}</dt>
                      <dd className="text-sm font-medium text-white leading-snug tabular-nums">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Start with 7 days free, then R60/month. No card needed to start.
                  </p>
                  <button
                    type="button"
                    onClick={handlePrimaryAction}
                    className="w-full py-3 px-5 rounded-lg bg-[#FACC15] hover:bg-[#fbbf24] text-[#070B14] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>{isAuthenticated ? 'Continue Learning' : 'Start 7-Day Free Trial'}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </article>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-white/10 py-10 mt-8">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} NEXOVIAN — the brain that grows with you. Mpumalanga, South Africa.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('landing', '/');
              }}
              className="hover:text-white transition-colors"
            >
              Home
            </a>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                navigate('about', '/about');
              }}
              className="hover:text-white transition-colors"
            >
              About NEXOVIAN
            </a>
            <a
              href="/papers"
              onClick={(e) => {
                e.preventDefault();
                navigate('papers', '/papers');
              }}
              className="hover:text-white transition-colors"
            >
              Past Papers
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutFounderPage;
