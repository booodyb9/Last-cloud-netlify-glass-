import { useState } from 'react';
import { motion } from 'motion/react';

const glassStyles = [
  { id: 'clear', name: 'شفاف', style: { backdropFilter: 'blur(0px)', backgroundColor: 'rgba(255,255,255,0.02)', boxShadow: 'inset 0 0 10px rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' } },
  { id: 'frosted', name: 'مثلج (ساندبلاست)', style: { backdropFilter: 'blur(16px) saturate(150%)', backgroundColor: 'rgba(255,255,255,0.2)', boxShadow: 'inset 0 0 20px rgba(255,255,255,0.3)', borderColor: 'rgba(255,255,255,0.4)' } },
  { id: 'tinted', name: 'ملون (برونزي)', style: { backdropFilter: 'blur(2px) brightness(0.6) sepia(0.3)', backgroundColor: 'rgba(120,80,50,0.3)', boxShadow: 'inset 0 0 15px rgba(120,80,50,0.3)', borderColor: 'rgba(120,80,50,0.3)' } },
  { id: 'reflective', name: 'عاكس (أزرق)', style: { backdropFilter: 'blur(2px) brightness(0.8) contrast(1.1)', backgroundColor: 'rgba(30,64,175,0.15)', backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.05) 30%, transparent 50%, rgba(255,255,255,0.2) 100%)', boxShadow: 'inset 0 0 20px rgba(255,255,255,0.4)', borderColor: 'rgba(255,255,255,0.4)' } },
];

export default function GlassVisualizer() {
  const [active, setActive] = useState(glassStyles[0].id);
  const current = glassStyles.find((s) => s.id === active)?.style || glassStyles[0].style;

  return (
    <section className="py-24 bg-frost relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-accent text-sm font-bold tracking-widest uppercase mb-3">المحاكي البصري</h2>
          <h3 className="font-display text-3xl md:text-5xl font-extrabold text-ink leading-tight">اكتشف أنواع الزجاج</h3>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-center justify-center">
          <div className="w-full lg:w-1/3 flex flex-col gap-3">
            {glassStyles.map((s) => (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={`p-4 border-2 transition-all flex items-center justify-between font-bold ${
                  active === s.id ? 'border-accent bg-white text-ink shadow-md' : 'border-transparent bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                <span>{s.name}</span>
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${active === s.id ? 'border-accent' : 'border-gray-400'}`}>
                  {active === s.id && <div className="w-2 h-2 bg-accent rounded-full" />}
                </div>
              </button>
            ))}
          </div>

          <div className="w-full lg:w-2/3 max-w-3xl">
            <div className="relative rounded-sm overflow-hidden shadow-2xl aspect-video bg-gray-200 border-[12px] border-ink">
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80" alt="منظر غرفة" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 p-4 sm:p-6 md:p-12">
                <div className="w-full h-full rounded-2xl border transition-all duration-700 ease-in-out relative overflow-hidden" style={current}>
                  <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                  <motion.div initial={{ x: '-150%' }} animate={{ x: '150%' }} transition={{ duration: 3, ease: 'linear', repeat: Infinity, repeatDelay: 5 }} className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-25deg] pointer-events-none w-1/2" />
                </div>
              </div>
              <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(0,0,0,0.6)] pointer-events-none" />
            </div>
            <div className="mt-4 text-center text-sm text-gray-500 flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />صورة تفاعلية للمحاكاة
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
