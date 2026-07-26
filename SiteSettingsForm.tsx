import { useEffect, useState } from 'react';
import { Save, Loader2 } from 'lucide-react';
import { siteSettingsService } from '../../services/siteSettingsService';
import type { SiteSettings } from '../../types';

const FIELDS: { key: keyof SiteSettings; label: string; type?: 'textarea' }[] = [
  { key: 'phone', label: 'رقم الهاتف (للعرض)' },
  { key: 'whatsapp_number', label: 'رقم واتساب (أرقام فقط، بدون +)' },
  { key: 'whatsapp_default_message', label: 'رسالة واتساب الافتراضية', type: 'textarea' },
  { key: 'email', label: 'البريد الإلكتروني' },
  { key: 'address', label: 'العنوان', type: 'textarea' },
  { key: 'working_hours', label: 'ساعات العمل', type: 'textarea' },
  { key: 'maps_embed_url', label: 'رابط خرائط جوجل (embed)' },
  { key: 'seo_default_title', label: 'عنوان SEO الافتراضي' },
  { key: 'seo_default_description', label: 'وصف SEO الافتراضي', type: 'textarea' },
  { key: 'seo_default_keywords', label: 'كلمات SEO المفتاحية', type: 'textarea' },
  { key: 'google_site_verification', label: 'رمز تحقق Google Search Console' },
  { key: 'site_domain', label: 'نطاق الموقع (https://...)' },
];

export default function SiteSettingsForm() {
  const [form, setForm] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    siteSettingsService.get().then(setForm).catch((e) => setError(String(e))).finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!form) return;
    setSaving(true);
    setError('');
    setSaved(false);
    try {
      const updated = await siteSettingsService.update(form);
      setForm(updated);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'فشل الحفظ');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader2 className="w-6 h-6 animate-spin text-accent" />;
  if (!form) return <div className="text-red-600 text-sm">{error || 'تعذر تحميل الإعدادات'}</div>;

  return (
    <div>
      <p className="text-xs text-gray-400 mb-6">هذه القيم تظهر في كل الموقع (رقم واتساب، الفوتر، وسوم SEO) — تعديل واحد هنا يحدّث كل الصفحات.</p>
      {error && <div className="bg-red-50 text-red-700 p-3 rounded-md text-sm mb-4">{error}</div>}
      {saved && <div className="bg-green-50 text-green-700 p-3 rounded-md text-sm mb-4">تم الحفظ بنجاح.</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FIELDS.map((f) => (
          <div key={f.key} className={f.type === 'textarea' ? 'md:col-span-2' : ''}>
            <label className="block text-sm font-bold text-gray-700 mb-1.5">{f.label}</label>
            {f.type === 'textarea' ? (
              <textarea
                rows={2}
                value={(form[f.key] as string) ?? ''}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-accent outline-none text-sm"
              />
            ) : (
              <input
                type="text"
                value={(form[f.key] as string) ?? ''}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-accent outline-none text-sm"
              />
            )}
          </div>
        ))}
      </div>

      <button
        onClick={handleSave}
        disabled={saving}
        className="mt-6 flex items-center gap-2 bg-accent text-white px-6 py-2.5 rounded-md font-bold hover:opacity-90 disabled:opacity-50"
      >
        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
        حفظ الإعدادات
      </button>
    </div>
  );
}
