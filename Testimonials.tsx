import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { testimonialsService } from '../services/entityServices';
import type { Testimonial } from '../types';

export default function Testimonials() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    testimonialsService.list().then(setItems).catch((e) => console.error('testimonials:', e)).finally(() => setLoading(false));
    return testimonialsService.subscribe(() => {
      testimonialsService.list().then(setItems).catch(() => {});
    });
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-accent text-sm font-bold tracking-widest uppercase mb-3">آراء العملاء</h2>
          <h3 className="font-display text-3xl md:text-5xl font-extrabold text-ink leading-tight">ماذا يقول عملاؤنا</h3>
        </div>

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => <div key={i} className="h-64 bg-border/30 animate-pulse rounded-sm" />)}
          </div>
        )}

        {!loading && items.length === 0 && (
          <div className="text-center text-gray-500 border border-dashed border-border rounded-sm py-16">
            لا توجد آراء عملاء منشورة بعد.
          </div>
        )}

        {!loading && items.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {items.map((t, index) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-frost p-8 border border-gray-200 relative flex flex-col"
              >
                <Quote className="absolute top-6 left-6 h-12 w-12 text-gray-200" />
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} className="h-5 w-5 fill-accent text-accent" />)}
                </div>
                <p className="text-gray-600 leading-relaxed mb-8 relative z-10 font-medium">"{t.content}"</p>
                <div className="border-t border-gray-200 pt-6 mt-auto">
                  <h4 className="font-bold text-ink">{t.name}</h4>
                  {t.role && <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-1">{t.role}</p>}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
