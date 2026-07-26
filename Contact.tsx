import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useSiteSettings } from '../contexts/SiteSettingsContext';
import { servicesService } from '../services/entityServices';
import { messagesService } from '../services/messagesService';
import type { Service } from '../types';

export default function Contact() {
  const settings = useSiteSettings();
  const [formData, setFormData] = useState({ name: '', phone: '', service: '', message: '' });
  const [hp, setHp] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    servicesService.list().then(setServices).catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await messagesService.submit({ ...formData, hp });
      setStatus('success');
      setFormData({ name: '', phone: '', service: '', message: '' });
    } catch (err) {
      console.error(err);
      setErrorMsg(err instanceof Error ? err.message : 'حدث خطأ أثناء الإرسال.');
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 bg-ink text-frost relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-accent text-sm font-bold tracking-widest uppercase mb-3">تواصل معنا</h2>
          <h3 className="font-display text-3xl md:text-5xl font-extrabold mb-6">مستعدون لتنفيذ مشروعك القادم</h3>
          <p className="text-lg text-frost-dim">احصل على استشارة مجانية وعرض سعر مبدئي لمشروعك.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-2 space-y-8">
            {settings.address && (
              <InfoRow icon={<MapPin className="h-6 w-6" />} title="موقعنا"><span>{settings.address}</span></InfoRow>
            )}
            {settings.phone && (
              <InfoRow icon={<Phone className="h-6 w-6" />} title="اتصل بنا"><span dir="ltr">{settings.phone}</span></InfoRow>
            )}
            {settings.email && (
              <InfoRow icon={<Mail className="h-6 w-6" />} title="البريد الإلكتروني"><span dir="ltr">{settings.email}</span></InfoRow>
            )}
            {settings.working_hours && (
              <InfoRow icon={<Clock className="h-6 w-6" />} title="ساعات العمل"><span>{settings.working_hours}</span></InfoRow>
            )}
          </motion.div>

          <div className="lg:col-span-3">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white p-10 shadow-2xl text-gray-900 border border-gray-200">
              <h4 className="text-3xl font-extrabold text-ink mb-8">أرسل لنا رسالة</h4>
              <form className="space-y-6" onSubmit={handleSubmit}>
                {status === 'success' && <div className="bg-green-50 text-green-700 p-4 border border-green-200">تم إرسال طلبك بنجاح! سنتواصل معك قريباً.</div>}
                {status === 'error' && <div className="bg-red-50 text-red-700 p-4 border border-red-200">{errorMsg}</div>}

                <input type="text" value={hp} onChange={(e) => setHp(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] w-px h-px opacity-0" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">الاسم الكريم</label>
                    <input type="text" id="name" required maxLength={120} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-200 focus:border-accent transition-colors bg-gray-50 outline-none" placeholder="أحمد محمد" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">رقم الجوال</label>
                    <input type="tel" id="phone" required maxLength={30} value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} dir="ltr" className="w-full px-4 py-3 border-2 border-gray-200 focus:border-accent transition-colors bg-gray-50 outline-none text-right" placeholder="+966 5X XXX XXXX" />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-bold text-gray-700 mb-2">نوع الخدمة المطلوبة</label>
                  <select id="service" value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-200 focus:border-accent transition-colors bg-gray-50 outline-none">
                    <option value="">اختر الخدمة...</option>
                    {services.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
                    <option value="other">أخرى</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">تفاصيل الطلب</label>
                  <textarea id="message" required maxLength={4000} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={4} className="w-full px-4 py-3 border-2 border-gray-200 focus:border-accent transition-colors bg-gray-50 outline-none resize-none" placeholder="اكتب تفاصيل مشروعك أو استفسارك هنا..." />
                </div>

                <button type="submit" disabled={status === 'submitting'} className="w-full bg-accent text-white font-bold py-4 hover:opacity-90 transition-opacity disabled:bg-gray-400">
                  {status === 'submitting' ? 'جاري الإرسال...' : 'إرسال الطلب'}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 bg-white/5 text-accent rounded-sm flex items-center justify-center shrink-0">{icon}</div>
      <div>
        <h4 className="text-xl font-bold mb-2">{title}</h4>
        <p className="text-frost-dim leading-relaxed">{children}</p>
      </div>
    </div>
  );
}
