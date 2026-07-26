import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { servicesService } from '../services/entityServices';
import { useSiteSettings } from '../contexts/SiteSettingsContext';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { Icon } from '../lib/icons';
import type { Service } from '../types';

export default function Services() {
  const settings = useSiteSettings();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    servicesService.list().then(setServices).catch((e) => console.error('services:', e)).finally(() => setLoading(false));
    return servicesService.subscribe(() => {
      servicesService.list().then(setServices).catch(() => {});
    });
  }, []);

  return (
    <section id="services" className="py-24 bg-frost">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-accent text-sm font-bold uppercase tracking-widest mb-3">خدماتنا</h2>
          <h3 className="font-display text-3xl md:text-5xl font-extrabold text-ink leading-tight mb-6">
            حلول زجاجية متكاملة لكل احتياجاتك
          </h3>
          <p className="text-lg text-frost-dim">
            نقدم مجموعة واسعة من خدمات تركيب الزجاج باستخدام أفضل الخامات العالمية وبأيدي فنيين محترفين.
          </p>
        </motion.div>

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => <div key={i} className="h-96 bg-border/40 animate-pulse rounded-sm" />)}
          </div>
        )}

        {!loading && services.length === 0 && (
          <div className="text-center text-frost-dim border border-dashed border-border rounded-sm py-16">
            لا توجد خدمات منشورة بعد.
          </div>
        )}

        {!loading && services.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-white overflow-hidden shadow-sm hover:shadow-2xl transition-shadow duration-300 group border border-gray-200 flex flex-col"
              >
                <Link to={`/services/${service.slug}`} className="h-48 overflow-hidden relative shrink-0 block bg-gray-100">
                  {service.image && (
                    <img src={service.image} alt={service.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  )}
                </Link>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="w-14 h-14 bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300 rounded-sm shrink-0">
                    <Icon name={service.icon} fallbackIndex={index} className="h-7 w-7" />
                  </div>
                  <Link to={`/services/${service.slug}`}>
                    <h4 className="text-xl font-bold text-ink mb-3 hover:text-accent transition-colors">{service.title}</h4>
                  </Link>
                  <p className="text-gray-600 leading-relaxed flex-grow mb-6">{service.description}</p>
                  <Link to={`/services/${service.slug}`} className="mt-auto inline-flex items-center justify-center gap-2 w-full border-2 border-accent text-accent hover:bg-accent hover:text-white px-4 py-3 text-sm font-bold rounded-sm transition-colors mb-3">
                    عرض التفاصيل
                  </Link>
                  <a
                    href={buildWhatsAppUrl(settings.whatsapp_number, `مرحباً، أود الاستفسار عن خدمة ${service.title}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white px-4 py-3 text-sm font-bold rounded-sm transition-colors"
                  >
                    طلب الخدمة عبر واتساب
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
