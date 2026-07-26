import { useState, useEffect } from 'react';
import SEO from '../../components/SEO';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { messagesService } from '../../services/messagesService';
import { servicesService } from '../../services/entityServices';
import type { Service } from '../../types';

export default function RequestQuote() {
  const [services, setServices] = useState<Service[]>([]);
  const [form, setForm] = useState({ name: '', phone: '', service: '', width: '', height: '', notes: '' });
  const [hp, setHp] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => { servicesService.list().then(setServices).catch(() => {}); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    const dims = form.width && form.height ? `الأبعاد التقريبية: ${form.width}م × ${form.height}م. ` : '';
    try {
      await messagesService.submit({
        name: form.name,
        phone: form.phone,
        service: form.service,
        message: `[طلب تسعيرة] ${dims}${form.notes}`,
        hp,
      });
      setStatus('success');
      setForm({ name: '', phone: '', service: '', width: '', height: '', notes: '' });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'حدث خطأ أثناء الإرسال.');
      setStatus('error');
    }
  };

  return (
    <>
      <SEO title="اطلب تسعيرة | شركة زجاج الرياض" path="/request-quote" />
      <Navbar />
      <main className="pt-32 pb-20 bg-frost min-h-screen">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl md:text-4xl font-extrabold text-ink mb-3">اطلب تسعيرة مجانية</h1>
          <p className="text-gray-600 mb-10">أخبرنا عن مشروعك وسنرد عليك بعرض سعر تقديري خلال 24 ساعة.</p>

          <form onSubmit={handleSubmit} className="bg-white p-8 shadow-xl border border-gray-200 space-y-6">
            {status === 'success' && <div className="bg-green-50 text-green-700 p-4 border border-green-200">تم إرسال طلبك بنجاح! سنتواصل معك قريباً.</div>}
            {status === 'error' && <div className="bg-red-50 text-red-700 p-4 border border-red-200">{errorMsg}</div>}
            <input type="text" value={hp} onChange={(e) => setHp(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] w-px h-px opacity-0" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">الاسم الكريم</label>
                <input type="text" required maxLength={120} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-200 focus:border-accent outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">رقم الجوال</label>
                <input type="tel" required maxLength={30} dir="ltr" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-200 focus:border-accent outline-none text-right" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">نوع الخدمة</label>
              <select required value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-200 focus:border-accent outline-none">
                <option value="">اختر الخدمة...</option>
                {services.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">العرض التقريبي (م)</label>
                <input type="number" min="0" step="0.1" value={form.width} onChange={(e) => setForm({ ...form, width: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-200 focus:border-accent outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">الارتفاع التقريبي (م)</label>
                <input type="number" min="0" step="0.1" value={form.height} onChange={(e) => setForm({ ...form, height: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-200 focus:border-accent outline-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">ملاحظات إضافية</label>
              <textarea rows={4} maxLength={4000} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-200 focus:border-accent outline-none resize-none" />
            </div>

            <button type="submit" disabled={status === 'submitting'} className="w-full bg-accent text-white font-bold py-4 hover:opacity-90 transition-opacity disabled:bg-gray-400">
              {status === 'submitting' ? 'جاري الإرسال...' : 'إرسال الطلب'}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
