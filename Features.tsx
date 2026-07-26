import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { featuresService } from '../services/entityServices';
import { Icon } from '../lib/icons';
import type { Feature } from '../types';

export default function Features() {
  const [features, setFeatures] = useState<Feature[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    featuresService.list().then(setFeatures).catch((e) => console.error('features:', e)).finally(() => setLoading(false));
    return featuresService.subscribe(() => {
      featuresService.list().then(setFeatures).catch(() => {});
    });
  }, []);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-accent text-sm font-bold tracking-widest uppercase mb-3">لماذا تختارنا؟</h2>
          <h3 className="font-display text-3xl md:text-5xl font-extrabold text-ink leading-tight">
            شريكك الموثوق لأعمال الزجاج في العاصمة
          </h3>
        </div>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => <div key={i} className="h-32 bg-border/30 animate-pulse rounded-sm" />)}
          </div>
        )}

        {!loading && features.length > 0 && (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-accent/10 text-accent rounded-sm flex items-center justify-center">
                    <Icon name={feature.icon} fallbackIndex={index} className="h-6 w-6" />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-ink mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
