import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useContent } from '../../contexts/ContentContext';
import { sanitizeHtml } from '../../lib/sanitize';

import Hero from '../../components/Hero';
import Services from '../../components/Services';
import Process from '../../components/Process';
import GlassVisualizer from '../../components/GlassVisualizer';
import Features from '../../components/Features';
import ProjectStats from '../../components/ProjectStats';
import Gallery from '../../components/Gallery';
import Testimonials from '../../components/Testimonials';
import TrustedPartners from '../../components/TrustedPartners';
import FAQ from '../../components/FAQ';
import Maintenance from '../../components/Maintenance';
import Blog from '../../components/Blog';
import Contact from '../../components/Contact';

const SectionMap: Record<string, React.FC> = {
  Hero, Services, Process, GlassVisualizer, Features, ProjectStats, Gallery, Testimonials, TrustedPartners, FAQ, Maintenance, Blog, Contact,
};

interface PageData {
  slug: string;
  title: string;
  showTitle?: boolean;
  content?: string;
  sections?: string[];
  seo?: { title?: string; description?: string; keywords?: string };
}

export default function DynamicPage() {
  const { slug } = useParams();
  const { contents, loading } = useContent();

  const pageData = useMemo<PageData | 'not_found' | null>(() => {
    if (loading) return null;

    const pages = contents.filter((c) => c.key.startsWith('page_') && c.type === 'page');
    for (const p of pages) {
      if (!p.body) continue; // skip empty rows individually, don't abort the whole search
      try {
        const data = JSON.parse(p.body) as PageData;
        if (data.slug === slug) return data;
      } catch (e) {
        console.error(`Malformed page JSON for content key "${p.key}":`, e);
        // continue to the next candidate instead of aborting the loop
      }
    }
    return 'not_found';
  }, [slug, contents, loading]);

  if (pageData === null) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen pt-32 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
        </main>
        <Footer />
      </>
    );
  }

  if (pageData === 'not_found') {
    return (
      <>
        <SEO title="الصفحة غير موجودة | 404" />
        <Navbar />
        <main className="min-h-screen pt-32 pb-12 px-4 flex flex-col items-center justify-center text-center">
          <h1 className="text-9xl font-bold text-accent mb-4">404</h1>
          <h2 className="text-3xl font-bold text-ink mb-6">عذراً، الصفحة غير موجودة</h2>
          <Link to="/" className="bg-accent text-white px-8 py-3 rounded-md hover:opacity-90 transition-opacity font-medium">العودة للرئيسية</Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <SEO title={pageData.seo?.title || pageData.title} description={pageData.seo?.description} keywords={pageData.seo?.keywords} />
      <Navbar />
      <main className="min-h-screen pt-20">
        {pageData.showTitle && (
          <div className="bg-frost py-12 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-4xl font-bold text-ink">{pageData.title}</h1>
            </div>
          </div>
        )}
        {pageData.content && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 prose prose-lg max-w-none">
            <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(pageData.content) }} />
          </div>
        )}
        {pageData.sections?.map((name, i) => {
          const Section = SectionMap[name];
          return Section ? <Section key={i} /> : null;
        })}
      </main>
      <Footer />
    </>
  );
}
