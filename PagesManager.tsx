import { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2, X, Save, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { previewSlug } from '../../lib/slug';
import type { Content } from '../../types';

const SECTION_NAMES = ['Hero', 'Services', 'Process', 'GlassVisualizer', 'Features', 'ProjectStats', 'Gallery', 'Testimonials', 'TrustedPartners', 'FAQ', 'Maintenance', 'Blog', 'Contact'];

interface PageData {
  slug: string;
  title: string;
  showTitle: boolean;
  content: string;
  sections: string[];
  seo: { title: string; description: string; keywords: string };
}

const EMPTY: PageData = { slug: '', title: '', showTitle: true, content: '', sections: [], seo: { title: '', description: '', keywords: '' } };

export default function PagesManager() {
  const [pages, setPages] = useState<Content[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<{ id?: number; data: PageData } | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const refresh = useCallback(() => {
    supabase.from('contents').select('*').eq('type', 'page').like('key', 'page_%')
      .then(({ data, error: err }) => {
        if (err) throw err;
        setPages((data ?? []) as Content[]);
      })
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    refresh();
    const channel = supabase.channel('pages-realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'contents' }, refresh)
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [refresh]);

  const parsedPage = (c: Content): PageData | null => {
    try { return JSON.parse(c.body); } catch { return null; }
  };

  const openNew = () => setEditing({ data: { ...EMPTY } });
  const openEdit = (c: Content) => {
    const data = parsedPage(c);
    if (data) setEditing({ id: c.id, data });
  };

  const toggleSection = (name: string) => {
    if (!editing) return;
    const has = editing.data.sections.includes(name);
    setEditing({
      ...editing,
      data: { ...editing.data, sections: has ? editing.data.sections.filter((s) => s !== name) : [...editing.data.sections, name] },
    });
  };

  const handleSave = async () => {
    if (!editing) return;
    setSaving(true);
    setError('');
    try {
      const slug = editing.data.slug || previewSlug(editing.data.title);
      const finalData = { ...editing.data, slug };
      const key = editing.id ? pages.find((p) => p.id === editing.id)?.key : `page_${slug}_${Date.now()}`;
      if (!key) throw new Error('تعذر تحديد المعرف');

      const { error: err } = await supabase
        .from('contents')
        .upsert({ id: editing.id, key, title: finalData.title, type: 'page', body: JSON.stringify(finalData) }, { onConflict: 'key' });
      if (err) throw err;
      setEditing(null);
      refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'فشل الحفظ');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('حذف هذه الصفحة نهائياً؟')) return;
    const { error: err } = await supabase.from('contents').delete().eq('id', id);
    if (err) setError(err.message);
    else refresh();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">صفحات مخصصة</h3>
        <button onClick={openNew} className="flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-md text-sm font-bold hover:opacity-90">
          <Plus className="w-4 h-4" />صفحة جديدة
        </button>
      </div>

      {error && <div className="bg-red-50 text-red-700 p-3 rounded-md text-sm mb-4">{error}</div>}

      {loading ? (
        <Loader2 className="w-6 h-6 animate-spin text-accent" />
      ) : pages.length === 0 ? (
        <div className="text-center text-gray-400 border border-dashed rounded-md py-10">لا توجد صفحات مخصصة بعد</div>
      ) : (
        <div className="space-y-2">
          {pages.map((p) => {
            const data = parsedPage(p);
            return (
              <div key={p.id} className="flex items-center justify-between bg-white border border-gray-200 rounded-md p-4">
                <div>
                  <div className="text-sm font-bold text-gray-800">{data?.title || p.title}</div>
                  <div className="text-xs text-gray-400" dir="ltr">/{data?.slug}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => openEdit(p)} className="p-2 text-gray-500 hover:text-accent" aria-label="تعديل"><Pencil className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(p.id)} className="p-2 text-gray-500 hover:text-red-600" aria-label="حذف"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setEditing(null)}>
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h4 className="font-bold text-lg">{editing.id ? 'تعديل الصفحة' : 'صفحة جديدة'}</h4>
              <button onClick={() => setEditing(null)} aria-label="إغلاق"><X className="w-5 h-5 text-gray-400" /></button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">العنوان</label>
                <input type="text" value={editing.data.title} onChange={(e) => setEditing({ ...editing, data: { ...editing.data, title: e.target.value } })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-accent outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">الرابط (slug) — يُنشأ تلقائياً إن تُرك فارغاً</label>
                <input type="text" dir="ltr" value={editing.data.slug} onChange={(e) => setEditing({ ...editing, data: { ...editing.data, slug: e.target.value } })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-accent outline-none text-sm" placeholder={previewSlug(editing.data.title)} />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={editing.data.showTitle} onChange={(e) => setEditing({ ...editing, data: { ...editing.data, showTitle: e.target.checked } })} />
                إظهار العنوان أعلى الصفحة
              </label>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">محتوى حر (HTML، اختياري)</label>
                <textarea rows={4} value={editing.data.content} onChange={(e) => setEditing({ ...editing, data: { ...editing.data, content: e.target.value } })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-accent outline-none text-sm font-mono" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">الأقسام الجاهزة</label>
                <div className="flex flex-wrap gap-2">
                  {SECTION_NAMES.map((name) => (
                    <button key={name} type="button" onClick={() => toggleSection(name)} className={`px-3 py-1.5 text-xs font-bold rounded-md ${editing.data.sections.includes(name) ? 'bg-accent text-white' : 'bg-gray-100 text-gray-600'}`}>
                      {name}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">عنوان SEO</label>
                <input type="text" value={editing.data.seo.title} onChange={(e) => setEditing({ ...editing, data: { ...editing.data, seo: { ...editing.data.seo, title: e.target.value } } })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-accent outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">وصف SEO</label>
                <textarea rows={2} value={editing.data.seo.description} onChange={(e) => setEditing({ ...editing, data: { ...editing.data, seo: { ...editing.data.seo, description: e.target.value } } })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-accent outline-none text-sm" />
              </div>
            </div>

            <button onClick={handleSave} disabled={saving} className="w-full mt-6 flex items-center justify-center gap-2 bg-accent text-white py-3 rounded-md font-bold hover:opacity-90 disabled:opacity-50">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              حفظ
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
