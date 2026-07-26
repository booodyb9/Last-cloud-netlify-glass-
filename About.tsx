import SEO from '../../components/SEO';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Process from '../../components/Process';
import { useContent } from '../../contexts/ContentContext';
import { sanitizeHtml } from '../../lib/sanitize';

export default function About() {
  const { getContent } = useContent();
  const about = getContent('about_content');

  return (
    <>
      <SEO title="من نحن | شركة زجاج الرياض" path="/about" />
      <Navbar />
      <main className="pt-32 pb-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl md:text-5xl font-extrabold text-ink mb-8">من نحن</h1>
          {about?.body ? (
            <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: sanitizeHtml(about.body) }} />
          ) : (
            <p className="text-lg text-gray-600 leading-relaxed">
              شركة زجاج الرياض شريكك الموثوق لجميع أعمال وتوريدات الزجاج في مدينة الرياض، نجمع بين الحرفية العالية والتقنيات الحديثة لتقديم نتائج تفوق التوقعات.
            </p>
          )}
        </div>
        <Process />
      </main>
      <Footer />
    </>
  );
}
