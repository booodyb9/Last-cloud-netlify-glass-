import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Icon } from '../lib/icons';
import { maintenanceTipsService } from '../services/entityServices';
import type { MaintenanceTip } from '../types';

export default function Maintenance() {
  const [tips, setTips] = useState<MaintenanceTip[]>([]);

  useEffect(() => {
    maintenanceTipsService.list().then(setTips).catch((e) => console.error('maintenance_tips:', e));
    return maintenanceTipsService.subscribe(() => {
      maintenanceTipsService.list().then(setTips).catch(() => {});
    });
  }, []);

  if (tips.length === 0) return null;

  return (
    <section id="maintenance" className="py-24 bg-ink text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/3">
            <h2 className="text-accent text-sm font-bold tracking-widest uppercase mb-3">دليل العناية</h2>
            <h3 className="font-display text-3xl md:text-5xl font-extrabold mb-6 leading-tight">كيف تحافظ على لمعان الزجاج؟</h3>
            <p className="text-frost-dim leading-relaxed">
              الزجاج النظيف والمشرق يضفي جمالاً على المساحة. اتبع هذه النصائح البسيطة للحفاظ على واجهات ونوافذ منزلك ومكتبك بأفضل حالة.
            </p>
          </div>

          <div className="lg:w-2/3 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tips.map((tip, index) => (
                <motion.div
                  key={tip.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors"
                >
                  <div className="w-12 h-12 bg-accent/20 text-accent flex items-center justify-center mb-6 rounded-sm">
                    <Icon name={tip.icon} fallbackIndex={index} className="h-6 w-6" />
                  </div>
                  <h4 className="text-xl font-bold mb-3">{tip.title}</h4>
                  <p className="text-frost-dim leading-relaxed text-sm">{tip.content}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
