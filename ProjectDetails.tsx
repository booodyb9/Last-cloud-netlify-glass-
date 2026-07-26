import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import SEO from '../../components/SEO';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { projectsService } from '../../services/entityServices';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';
import { buildWhatsAppUrl } from '../../lib/whatsapp';
import type { Project } from '../../types';

export default function ProjectDetails() {
  const { slug } = useParams();
  const settings = useSiteSettings();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    projectsService.getBySlug(slug).then(setProject).catch((e) => console.error(e)).finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (<><Navbar /><main className="min-h-screen pt-32 flex items-center justify-center"><div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" /></main><Footer /></>);
  }

  if (!project) {
    return (
      <>
        <SEO title="المشروع غير موجود | 404" />
        <Navbar />
        <main className="min-h-screen pt-32 pb-12 px-4 flex flex-col items-center justify-center text-center">
          <h1 className="text-6xl font-bold text-accent mb-4">404</h1>
          <p className="text-gray-600 mb-8">لم يتم العثور على هذا المشروع.</p>
          <Link to="/portfolio" className="bg-accent text-white px-8 py-3 rounded-md font-medium">جميع المشاريع</Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <SEO title={`${project.title} | شركة زجاج الرياض`} description={project.description} path={`/portfolio/${project.slug}`} />
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-accent font-bold mb-8 text-sm"><ArrowRight className="w-4 h-4" />جميع المشاريع</Link>
          <span className="text-accent text-sm font-bold tracking-widest uppercase">{project.category}</span>
          <h1 className="font-display text-3xl md:text-5xl font-extrabold text-ink mt-2 mb-6">{project.title}</h1>
          <img src={project.image} alt={project.title} className="w-full h-96 object-cover rounded-sm mb-8" />
          <p className="text-lg text-gray-600 leading-relaxed mb-10">{project.description}</p>
          <a href={buildWhatsAppUrl(settings.whatsapp_number, `مرحباً، أود الاستفسار عن مشروع ${project.title}`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 font-bold rounded-sm hover:opacity-90 transition-opacity">
            استفسار عبر واتساب
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
