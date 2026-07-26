import { useEffect, useState } from 'react';
import { Save, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import type { Content } from '../../types';

const PROSE_KEYS: { key: string; label: string }[] = [
  { key: 'hero_content', label: 'نص الهيرو (الصفحة الرئيسية)' },
  { key: 'features_intro', label: 'مقدمة قسم لماذا تختارنا' },
  { key: 'services_intro', label: 'مقدمة قسم الخدمات' },
  { key: 'blog_intro', label: 'مقدمة المدونة' },
  { key: 'contact_content', label: 'نص قسم التواصل' },
  { key: 'about_content', label: 'محتوى صفحة من نحن' },
  { key: 'privacy_policy_content', label: 'سياسة الخصوصية' },
  { key: 'terms_content', label: 'الشروط والأحكام' },
];

export default function ProseContentEditor() {
  const [activeKey, setActiveKey] = useState(PROSE_KEYS[0].key);
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    supabase.from('contents').select('*').eq('key', activeKey).maybeSingle()
      .then(({ data, error: err }) => {
        if (err) throw err;
        setBody((data as Content | null)?.body ?? '');
      })
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false));
  }, [activeKey]);

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      const label = PROSE_KEYS.find((p) => p.key === activeKey)?.label ?? activeKey;
      const { error: err } = await supabase
        .from('contents')
        .upsert({ key: activeKey, title: label, type: 'prose', body }, { onConflict: 'key' });
      if (err) throw err;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'فشل الحفظ');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6">
        {PROSE_KEYS.map((p) => (
          <button
            key={p.key}
            onClick={() => setActiveKey(p.key)}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors ${
              activeKey === p.key ? 'bg-accent text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {error && <div className="bg-red-50 text-red-700 p-3 rounded-md text-sm mb-4">{error}</div>}

      {loading ? (
        <Loader2 className="w-6 h-6 animate-spin text-accent" />
      ) : (
        <>
          <p className="text-xs text-gray-400 mb-2">يدعم وسوم HTML الأساسية (h1, p, strong, ul, a...) — يتم تنقيته تلقائياً قبل النشر.</p>
          <textarea
            rows={10}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:border-accent outline-none text-sm font-mono"
            placeholder="<p>اكتب المحتوى هنا...</p>"
          />
          <button
            onClick={handleSave}
            disabled={saving}
            className="mt-4 flex items-center gap-2 bg-accent text-white px-6 py-2.5 rounded-md font-bold hover:opacity-90 disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            حفظ
          </button>
        </>
      )}
    </div>
  );
}
