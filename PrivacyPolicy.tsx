import SEO from '../../components/SEO';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useContent } from '../../contexts/ContentContext';
import { sanitizeHtml } from '../../lib/sanitize';

export default function PrivacyPolicy() {
  const { getContent } = useContent();
  const content = getContent('privacy_policy_content');

  return (
    <>
      <SEO title="سياسة الخصوصية | شركة زجاج الرياض" path="/privacy-policy" />
      <Navbar />
      <main className="pt-32 pb-20 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl md:text-4xl font-extrabold text-ink mb-8">سياسة الخصوصية</h1>
          {content?.body ? (
            <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: sanitizeHtml(content.body) }} />
          ) : (
            <p className="text-gray-500">لم يتم إضافة محتوى سياسة الخصوصية بعد من لوحة التحكم.</p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
