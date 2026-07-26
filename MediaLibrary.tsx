import { useEffect, useState, useCallback, useRef } from 'react';
import { Upload, Trash2, Copy, Loader2, Check } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import type { MediaFile } from '../../types';

export default function MediaLibrary() {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const refresh = useCallback(() => {
    supabase.from('media').select('*').order('id', { ascending: false })
      .then(({ data, error: err }) => {
        if (err) throw err;
        setFiles((data ?? []) as MediaFile[]);
      })
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    refresh();
    const channel = supabase.channel('media-realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'media' }, refresh)
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [refresh]);

  const handleUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    setError('');
    try {
      for (const file of Array.from(fileList)) {
        const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
        const { error: uploadErr } = await supabase.storage.from('media').upload(path, file);
        if (uploadErr) throw uploadErr;
        const { data: urlData } = supabase.storage.from('media').getPublicUrl(path);
        const { error: insertErr } = await supabase.from('media').insert({ name: file.name, url: urlData.publicUrl, storage_path: path });
        if (insertErr) throw insertErr;
      }
      refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'فشل الرفع');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleDelete = async (file: MediaFile) => {
    if (!confirm('حذف هذا الملف نهائياً؟')) return;
    try {
      const { error: storageErr } = await supabase.storage.from('media').remove([file.storage_path]);
      if (storageErr) throw storageErr;
      const { error: dbErr } = await supabase.from('media').delete().eq('id', file.id);
      if (dbErr) throw dbErr;
      refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'فشل الحذف');
    }
  };

  const copyUrl = (file: MediaFile) => {
    navigator.clipboard.writeText(file.url);
    setCopiedId(file.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">مكتبة الوسائط</h3>
        <label className="flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-md text-sm font-bold hover:opacity-90 cursor-pointer">
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          رفع ملفات
          <input ref={inputRef} type="file" multiple accept="image/*" className="hidden" onChange={(e) => handleUpload(e.target.files)} disabled={uploading} />
        </label>
      </div>

      {error && <div className="bg-red-50 text-red-700 p-3 rounded-md text-sm mb-4">{error}</div>}

      {loading ? (
        <Loader2 className="w-6 h-6 animate-spin text-accent" />
      ) : files.length === 0 ? (
        <div className="text-center text-gray-400 border border-dashed rounded-md py-10">لا توجد ملفات بعد</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {files.map((f) => (
            <div key={f.id} className="group relative border border-gray-200 rounded-md overflow-hidden bg-gray-50">
              <img src={f.url} alt={f.name} loading="lazy" className="w-full h-28 object-cover" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button onClick={() => copyUrl(f)} className="p-2 bg-white rounded-full" aria-label="نسخ الرابط">
                  {copiedId === f.id ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4 text-gray-700" />}
                </button>
                <button onClick={() => handleDelete(f)} className="p-2 bg-white rounded-full" aria-label="حذف">
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
              <div className="px-2 py-1 text-[10px] text-gray-500 truncate">{f.name}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
