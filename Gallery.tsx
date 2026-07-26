import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { projectsService } from '../services/entityServices';
import { useSiteSettings } from '../contexts/SiteSettingsContext';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import type { Project } from '../types';

const ALL = 'الكل';

export default function Gallery() {
  const settings = useSiteSettings();
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [selected, setSelected] = useState<Project | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    projectsService.list().then(setProjects).catch((e) => console.error('projects:', e)).finally(() => setLoading(false));
    return projectsService.subscribe(() => {
      projectsService.list().then(setProjects).catch(() => {});
    });
  }, []);

  const categories = [ALL, ...Array.from(new Set(projects.map((p) => p.category)))];
  const filtered = activeCategory === ALL ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-accent text-sm font-bold uppercase tracking-widest mb-3">معرض أعمالنا</h2>
          <h3 className="font-display text-3xl md:text-5xl font-extrabold text-ink leading-tight mb-6">مشاريع نفتخر بإنجازها</h3>
        </div>

        {!loading && projects.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 text-sm font-bold tracking-widest transition-colors ${
                  activeCategory === cat ? 'bg-ink text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="h-64 bg-border/30 animate-pulse" />)}
          </div>
        )}

        {!loading && projects.length === 0 && (
          <div className="text-center text-gray-500 border border-dashed border-border rounded-sm py-16">
            لا توجد مشاريع منشورة بعد.
          </div>
        )}

        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 auto-rows-[280px] gap-6">
          <AnimatePresence>
            {filtered.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative overflow-hidden bg-gray-100 border border-gray-200 cursor-pointer"
                onClick={() => setSelected(project)}
              >
                <img src={project.image} alt={project.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-accent text-xs font-bold tracking-widest uppercase mb-2">{project.category}</span>
                  <h4 className="text-white text-xl font-bold mb-2">{project.title}</h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-sm"
          >
            <button onClick={() => setSelected(null)} className="absolute top-6 right-6 text-white/70 hover:text-white bg-black/50 hover:bg-black/80 rounded-full p-2 transition-colors z-10" aria-label="إغلاق">
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-ink rounded-sm overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              <div className="w-full md:w-2/3 h-[40vh] md:h-[70vh]">
                <img src={selected.image} alt={selected.title} className="w-full h-full object-cover" />
              </div>
              <div className="w-full md:w-1/3 p-8 flex flex-col justify-center border-t md:border-t-0 md:border-r border-white/10">
                <span className="text-accent text-sm font-bold tracking-widest uppercase mb-2">{selected.category}</span>
                <h4 className="text-white text-3xl font-bold mb-4">{selected.title}</h4>
                <p className="text-gray-400 text-lg leading-relaxed mb-8">{selected.description}</p>
                <a
                  href={buildWhatsAppUrl(settings.whatsapp_number, `مرحباً، أود الاستفسار عن مشروع ${selected.title}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white px-6 py-4 text-lg font-bold rounded-sm hover:opacity-90 transition-opacity w-full"
                >
                  استفسار عبر واتساب
                </a>
                <Link to={`/portfolio/${selected.slug}`} className="inline-flex items-center justify-center gap-2 mt-3 border-2 border-white/30 text-white px-6 py-3 text-sm font-bold rounded-sm hover:bg-white/10 transition-colors w-full">
                  عرض التفاصيل الكاملة
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
