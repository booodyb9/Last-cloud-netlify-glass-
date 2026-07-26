import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useSiteSettings } from '../contexts/SiteSettingsContext';
import { buildWhatsAppUrl } from '../lib/whatsapp';

const LINKS = [
  { to: '/', label: 'الرئيسية' },
  { to: '/about', label: 'من نحن' },
  { to: '/services', label: 'خدماتنا' },
  { to: '/portfolio', label: 'أعمالنا' },
  { to: '/blog', label: 'المدونة' },
  { to: '/faq', label: 'الأسئلة الشائعة' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const settings = useSiteSettings();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled ? 'bg-ink/95 backdrop-blur-lg border-b border-border shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 border border-accent rounded-sm relative bg-accent/10">
            <div className="absolute inset-1.5 border border-border rotate-12" />
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-frost text-base">شركة زجاج الرياض</div>
            <div className="text-[10px] text-frost-dim tracking-[2px] uppercase">Riyadh Glass</div>
          </div>
        </Link>

        <ul className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors ${
                    isActive ? 'text-accent' : 'text-frost-dim hover:text-frost'
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            aria-label="تبديل المظهر بين النهار والليل"
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-frost-dim hover:text-accent hover:border-accent transition-colors"
          >
            {theme === 'night' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          <a
            href={buildWhatsAppUrl(settings.whatsapp_number, settings.whatsapp_default_message)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-ink px-5 py-2.5 rounded-sm text-sm font-bold hover:opacity-90 transition-opacity"
          >
            اطلب تسعيرة
          </a>
        </div>

        <button
          className="lg:hidden text-frost"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="القائمة"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-ink border-t border-border overflow-hidden"
          >
            <ul className="px-4 py-4 flex flex-col gap-1">
              {LINKS.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block py-3 text-sm font-semibold border-b border-border ${
                        isActive ? 'text-accent' : 'text-frost-dim'
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="px-4 pb-4 flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-frost-dim shrink-0"
                aria-label="تبديل المظهر"
              >
                {theme === 'night' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>
              <a
                href={buildWhatsAppUrl(settings.whatsapp_number, settings.whatsapp_default_message)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center bg-accent text-ink px-5 py-3 rounded-sm text-sm font-bold"
              >
                اطلب تسعيرة
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
