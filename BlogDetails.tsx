import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import SEO from '../../components/SEO';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { blogPostsService } from '../../services/entityServices';
import { sanitizeHtml } from '../../lib/sanitize';
import type { BlogPost } from '../../types';

export default function BlogDetails() {
  const { slug } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    blogPostsService.getBySlug(slug).then(setPost).catch((e) => console.error(e)).finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (<><Navbar /><main className="min-h-screen pt-32 flex items-center justify-center"><div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" /></main><Footer /></>);
  }

  if (!post || !post.published) {
    return (
      <>
        <SEO title="المقال غير موجود | 404" />
        <Navbar />
        <main className="min-h-screen pt-32 pb-12 px-4 flex flex-col items-center justify-center text-center">
          <h1 className="text-6xl font-bold text-accent mb-4">404</h1>
          <p className="text-gray-600 mb-8">لم يتم العثور على هذا المقال.</p>
          <Link to="/blog" className="bg-accent text-white px-8 py-3 rounded-md font-medium">جميع المقالات</Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <SEO title={`${post.title} | شركة زجاج الرياض`} description={post.excerpt || undefined} path={`/blog/${post.slug}`} />
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/blog" className="inline-flex items-center gap-2 text-accent font-bold mb-8 text-sm"><ArrowRight className="w-4 h-4" />جميع المقالات</Link>
          {post.category && <span className="text-accent text-sm font-bold tracking-widest uppercase">{post.category}</span>}
          <h1 className="font-display text-3xl md:text-5xl font-extrabold text-ink mt-2 mb-4">{post.title}</h1>
          <div className="flex items-center text-gray-400 text-sm mb-8"><Calendar className="h-4 w-4 ml-2" /><time>{new Date(post.published_at).toLocaleDateString('ar-SA')}</time></div>
          {post.cover_image && <img src={post.cover_image} alt={post.title} className="w-full h-80 object-cover rounded-sm mb-10" />}
          <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.body) }} />
        </div>
      </main>
      <Footer />
    </>
  );
}
