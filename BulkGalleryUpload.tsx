import { useState } from 'react';
import { Upload, Loader2, Trash2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { projectsService } from '../../services/entityServices';

interface Draft {
  file: File;
  preview: string;
  title: string;
  category: string;
  description: string;
}

export default function BulkGalleryUpload() {
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const onSelect = (fileList: FileList | null) => {
    if (!fileList) return;
    const next = Array.from(fileList).map((file) => ({
      file, preview: URL.createObjectURL(file), title: '', category: '', description: '',
    }));
    setDrafts((prev) => [...prev, ...next]);
    setDone(false);
  };

  const updateDraft = (i: number, patch: Partial<Draft>) => {
    setDrafts((prev) => prev.map((d, idx) => (idx === i ? { ...d, ...patch } : d)));
  };

  const removeDraft = (i: number) => setDrafts((prev) => prev.filter((_, idx) => idx !== i));

  const handleUploadAll = async () => {
    if (drafts.some((d) => !d.title || !d.category)) {
      setError('أكمل العنوان والتصنيف لكل صورة قبل الرفع');
      return;
    }
    setUploading(true);
    setError('');
    setProgress(0);
    try {
      for (let i = 0; i < drafts.length; i++) {
        const d = drafts[i];
        const path = `projects/${Date.now()}-${d.file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
        const { error: uploadErr } = await supabase.storage.from('media').upload(path, d.file);
        if (uploadErr) throw uploadErr;
        const { data: urlData } = supabase.storage.from('media').getPublicUrl(path);
        await projectsService.create({
          title: d.title, category: d.category, description: d.description, image: urlData.publicUrl,
        });
        setProgress(i + 1);
      }
      drafts.forEach((d) => URL.revokeObjectURL(d.preview));
      setDrafts([]);
      setDone(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'فشل الرفع');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <h3 className="text-lg font-bold text-gray-900 mb-6">رفع متعدد للمشاريع</h3>

      <label className="flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-md py-10 cursor-pointer hover:border-accent transition-colors mb-6">
        <Upload className="w-5 h-5 text-gray-400" />
        <span className="text-sm text-gray-500">اختر صور المشاريع (يمكن اختيار عدة صور)</span>
        <input type="file" multiple accept="image/*" className="hidden" onChange={(e) => onSelect(e.target.files)} />
      </label>

      {error && <div className="bg-red-50 text-red-700 p-3 rounded-md text-sm mb-4">{error}</div>}
      {done && <div className="bg-green-50 text-green-700 p-3 rounded-md text-sm mb-4">تم رفع جميع المشاريع بنجاح.</div>}

      {drafts.length > 0 && (
        <div className="space-y-4 mb-6">
          {drafts.map((d, i) => (
            <div key={i} className="flex gap-4 border border-gray-200 rounded-md p-4">
              <img src={d.preview} alt="" className="w-24 h-24 object-cover rounded-md shrink-0" />
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input placeholder="عنوان المشروع" value={d.title} onChange={(e) => updateDraft(i, { title: e.target.value })} className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:border-accent outline-none" />
                <input placeholder="التصنيف" value={d.category} onChange={(e) => updateDraft(i, { category: e.target.value })} className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:border-accent outline-none" />
                <input placeholder="وصف مختصر" value={d.description} onChange={(e) => updateDraft(i, { description: e.target.value })} className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:border-accent outline-none sm:col-span-2" />
              </div>
              <button onClick={() => removeDraft(i)} className="text-gray-400 hover:text-red-600 shrink-0" aria-label="إزالة"><Trash2 className="w-4 h-4" /></button>
            </div>
          ))}

          <button onClick={handleUploadAll} disabled={uploading} className="w-full flex items-center justify-center gap-2 bg-accent text-white py-3 rounded-md font-bold hover:opacity-90 disabled:opacity-50">
            {uploading ? <><Loader2 className="w-4 h-4 animate-spin" />جاري الرفع ({progress}/{drafts.length})</> : `رفع ${drafts.length} مشروع`}
          </button>
        </div>
      )}
    </div>
  );
}
