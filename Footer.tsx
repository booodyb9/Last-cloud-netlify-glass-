import { Link } from 'react-router-dom';
import { Building2, MapPin, Phone, Mail } from 'lucide-react';
import { useSiteSettings } from '../contexts/SiteSettingsContext';

export default function Footer() {
  const settings = useSiteSettings();

  return (
    <footer className="bg-ink text-frost-dim py-16 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-10">
          <div className="md:col-span-12 lg:col-span-4">
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="h-6 w-6 text-accent" />
              <span className="font-display font-bold text-lg text-frost">شركة زجاج الرياض</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm mb-4">
              شركتك الموثوقة لجميع أعمال وتوريدات الزجاج في مدينة الرياض.
            </p>
            {settings.address && (
              <div className="flex items-start gap-2 text-sm mb-2">
                <MapPin className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </div>
            )}
            {settings.phone && (
              <div className="flex items-center gap-2 text-sm mb-2" dir="ltr">
                <Phone className="h-4 w-4 text-accent shrink-0" />
                <span>{settings.phone}</span>
              </div>
            )}
            {settings.email && (
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-accent shrink-0" />
                <span dir="ltr">{settings.email}</span>
              </div>
            )}
          </div>

          <div className="md:col-span-4 lg:col-span-2">
            <h4 className="text-frost font-bold tracking-widest uppercase text-xs mb-5">روابط سريعة</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-accent transition-colors">الرئيسية</Link></li>
              <li><Link to="/about" className="hover:text-accent transition-colors">من نحن</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">خدماتنا</Link></li>
              <li><Link to="/portfolio" className="hover:text-accent transition-colors">أعمالنا</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">اتصل بنا</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-2">
            <h4 className="text-frost font-bold tracking-widest uppercase text-xs mb-5">موارد</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/blog" className="hover:text-accent transition-colors">المدونة</Link></li>
              <li><Link to="/testimonials" className="hover:text-accent transition-colors">آراء العملاء</Link></li>
              <li><Link to="/faq" className="hover:text-accent transition-colors">الأسئلة الشائعة</Link></li>
              <li><Link to="/request-quote" className="hover:text-accent transition-colors">اطلب تسعيرة</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-4">
            <h4 className="text-frost font-bold tracking-widest uppercase text-xs mb-5">ساعات العمل</h4>
            <p className="text-sm leading-relaxed">{settings.working_hours || '—'}</p>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-sm text-center md:text-right flex flex-col md:flex-row justify-between items-center gap-4">
          <p>جميع الحقوق محفوظة &copy; {new Date().getFullYear()} شركة زجاج الرياض</p>
          <div className="flex gap-4 items-center flex-wrap justify-center">
            <Link to="/privacy-policy" className="hover:text-accent transition-colors">سياسة الخصوصية</Link>
            <span className="text-border">|</span>
            <Link to="/terms" className="hover:text-accent transition-colors">الشروط والأحكام</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
