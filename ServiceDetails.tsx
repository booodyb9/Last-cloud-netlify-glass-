import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import SEO from '../../components/SEO';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { servicesService } from '../../services/entityServices';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';
import { buildWhatsAppUrl } from '../../lib/whatsapp';
import { Icon } from '../../lib/icons';
import { ArrowRight } from 'lucide-react';
import type { Service } from '../../types';

export default function ServiceDetails() {
  const { slug } = useParams();
  const settings = useSiteSettings();
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    servicesService.getBySlug(slug).then(setService).catch((e) => console.error(e)).finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen pt-32 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
        </main>
        <Footer />
      </>
    );
  }

  if (!service) {
    return (
      <>
        <SEO title="الخدمة غير موجودة | 404" />
        <Navbar />
        <main className="min-h-screen pt-32 pb-12 px-4 flex flex-col items-center justify-center text-center">
          <h1 className="text-6xl font-bold text-accent mb-4">404</h1>
          <p className="text-gray-600 mb-8">لم يتم العثور على هذه الخدمة.</p>
          <Link to="/services" className="bg-accent text-white px-8 py-3 rounded-md font-medium">جميع الخدمات</Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <SEO title={`${service.title} | شركة زجاج الرياض`} description={service.description} path={`/services/${service.slug}`} />
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/services" className="inline-flex items-center gap-2 text-accent font-bold mb-8 text-sm">
            <ArrowRight className="w-4 h-4" />جميع الخدمات
          </Link>
          <div className="w-16 h-16 bg-accent/10 text-accent flex items-center justify-center mb-6 rounded-sm">
            <Icon name={service.icon} className="h-8 w-8" />
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-extrabold text-ink mb-6">{service.title}</h1>
          {service.image && <img src={service.image} alt={service.title} className="w-full h-80 object-cover rounded-sm mb-8" />}
          <p className="text-lg text-gray-600 leading-relaxed mb-10">{service.description}</p>
          <a
            href={buildWhatsAppUrl(settings.whatsapp_number, `مرحباً، أود الاستفسار عن خدمة ${service.title}`)}
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 font-bold rounded-sm hover:opacity-90 transition-opacity"
          >
            طلب الخدمة عبر واتساب
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
