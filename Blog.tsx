import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, ArrowLeft } from 'lucide-react';
import { blogPostsService } from '../services/entityServices';
import type { BlogPost } from '../types';

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    blogPostsService.list('published_at', false).then(setPosts).catch((e) => console.error('blog_posts:', e)).finally(() => setLoading(false));
    return blogPostsService.subscribe(() => {
      blogPostsService.list('published_at', false).then(setPosts).catch(() => {});
    });
  }, []);

  return (
    <section id="blog" className="py-24 bg-frost relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-accent text-sm font-bold tracking-widest uppercase mb-3">المدونة والمعرفة</h2>
          <h3 className="font-display text-3xl md:text-5xl font-extrabold text-ink leading-tight mb-4">أحدث المقالات والنصائح</h3>
        </div>

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => <div key={i} className="h-80 bg-border/30 animate-pulse" />)}
          </div>
        )}

        {!loading && posts.length === 0 && (
          <div className="text-center text-gray-500 border border-dashed border-border rounded-sm py-16">
            لا توجد مقالات منشورة بعد.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-sm border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              <div className="relative h-48 overflow-hidden bg-gray-200">
                {post.cover_image && (
                  <img src={post.cover_image} alt={post.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                )}
                {post.category && (
                  <div className="absolute top-4 right-4 bg-accent text-white text-xs font-bold px-3 py-1 rounded-sm">{post.category}</div>
                )}
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center text-gray-400 text-sm mb-3">
                  <Calendar className="h-4 w-4 ml-2" />
                  <time>{new Date(post.published_at).toLocaleDateString('ar-SA')}</time>
                </div>
                <h4 className="text-xl font-bold text-ink mb-3 line-clamp-2 group-hover:text-accent transition-colors">{post.title}</h4>
                {post.excerpt && <p className="text-gray-600 mb-6 line-clamp-3 flex-grow">{post.excerpt}</p>}
                <div className="mt-auto">
                  <Link to={`/blog/${post.slug}`} className="flex items-center text-accent font-bold group-hover:opacity-80 transition-opacity">
                    اقرأ المزيد
                    <ArrowLeft className="h-4 w-4 mr-2 transform group-hover:-translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
