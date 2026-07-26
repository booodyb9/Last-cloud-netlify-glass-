import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import { useSiteSettings } from '../contexts/SiteSettingsContext';
import { heroSlidesService } from '../services/entityServices';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import GlassCanvasBackground from './GlassCanvasBackground';
import type { HeroSlide } from '../types';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Hero() {
  const settings = useSiteSettings();
  const [slides, setSlides] = useState<HeroSlide[]>([]);

  useEffect(() => {
    heroSlidesService.list().then(setSlides).catch((e) => console.error('hero_slides:', e));
    return heroSlidesService.subscribe(() => {
      heroSlidesService.list().then(setSlides).catch(() => {});
    });
  }, []);

  return (
    <div className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden min-h-[90vh] flex items-center bg-ink text-frost">
      <GlassCanvasBackground />

      {slides.length > 0 && (
        <div className="absolute inset-0 z-0">
          <Swiper
            modules={[Autoplay, EffectFade]}
            effect="fade"
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            loop
            className="w-full h-full"
          >
            {slides.map((s) => (
              <SwiperSlide key={s.id}>
                <img src={s.image_url} alt={s.alt_text || ''} className="w-full h-full object-cover opacity-20" />
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="absolute inset-0 bg-gradient-to-l from-ink via-ink/85 to-transparent" />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="max-w-3xl">
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.15 } } }}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 text-accent text-xs font-bold uppercase tracking-tighter mb-6 rounded-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-sm bg-accent opacity-75" />
                <span className="relative inline-flex rounded-sm h-2.5 w-2.5 bg-accent" />
              </span>
              الشركة الرائدة في الرياض
            </motion.div>

            <motion.h1 variants={fadeUp} className="font-display text-4xl md:text-6xl font-extrabold leading-[1.15] mb-6">
              <span className="block text-frost-dim font-medium text-2xl md:text-3xl mb-2">زجاج سيكوريت عالي الجودة</span>
              <span className="block bg-gradient-to-l from-frost via-accent to-accent-2 bg-clip-text text-transparent">
                شفافية بالنهار، وفخامة بالليل
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-lg text-frost-dim mb-8 leading-relaxed max-w-2xl">
              نقدم حلولاً مبتكرة وعصرية لتركيب الزجاج للمشاريع التجارية والسكنية في جميع أنحاء الرياض. جودة عالية، دقة في التنفيذ، وأسعار تنافسية.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <a
                href={buildWhatsAppUrl(settings.whatsapp_number, settings.whatsapp_default_message)}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-8 py-4 font-bold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 rounded-sm"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>
                تواصل عبر واتساب
              </a>
              <a href="#services" className="bg-transparent text-frost border-2 border-border px-8 py-4 font-bold text-lg hover:border-accent hover:text-accent transition-colors flex items-center justify-center rounded-sm">
                استكشف خدماتنا
              </a>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-12 flex flex-wrap gap-6 items-center text-sm font-bold text-frost-dim">
              {['ضمان يصل لـ 10 سنوات', 'تنفيذ سريع واحترافي', 'معاينة مجانية للموقع'].map((t) => (
                <div key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                  <span>{t}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
