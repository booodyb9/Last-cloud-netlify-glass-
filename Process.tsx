import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { processStepsService } from '../services/entityServices';
import { Icon } from '../lib/icons';
import type { ProcessStep } from '../types';

// Tailwind needs static class names at build time — a template-literal class
// (`lg:grid-cols-${n}`) would get purged. Explicit lookup instead.
const GRID_COLS: Record<number, string> = {
  1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5', 6: 'lg:grid-cols-6',
};

export default function Process() {
  const [steps, setSteps] = useState<ProcessStep[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    processStepsService.list().then(setSteps).catch((e) => console.error('process_steps:', e)).finally(() => setLoading(false));
    return processStepsService.subscribe(() => {
      processStepsService.list().then(setSteps).catch(() => {});
    });
  }, []);

  if (!loading && steps.length === 0) return null;

  return (
    <section id="process" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-accent text-sm font-bold tracking-widest uppercase mb-3">آلية العمل</h2>
          <h3 className="font-display text-3xl md:text-5xl font-extrabold text-ink leading-tight">خطوات التنفيذ</h3>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-3 ${GRID_COLS[Math.min(steps.length || 5, 6)] || 'lg:grid-cols-5'} gap-12 lg:gap-8`}>
          {loading
            ? [1, 2, 3, 4, 5].map((i) => <div key={i} className="h-40 bg-border/30 animate-pulse rounded-sm" />)
            : steps.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-20 h-20 bg-white border-4 border-gray-50 rounded-full flex items-center justify-center text-accent shadow-sm mb-6 relative">
                    <Icon name={step.icon} fallbackIndex={index} />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-ink text-white text-sm font-bold rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                      {index + 1}
                    </div>
                  </div>
                  <h4 className="text-xl font-bold text-ink mb-3">{step.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed max-w-[250px] mx-auto">{step.description}</p>
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}
