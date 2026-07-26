import { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2, X, Save, Loader2 } from 'lucide-react';
import { ICONS } from '../../lib/icons';

export interface FieldConfig<T> {
  key: keyof T & string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'icon' | 'rating' | 'url';
  required?: boolean;
}

interface CrudLike<T> {
  list: (orderBy?: string, ascending?: boolean) => Promise<T[]>;
  create: (payload: Partial<T>) => Promise<T>;
  update: (id: T extends { id: infer I } ? I : never, payload: Partial<T>) => Promise<T>;
  remove: (id: T extends { id: infer I } ? I : never) => Promise<void>;
  subscribe: (onChange: () => void) => () => void;
}

interface Props<T extends { id: number }> {
  title: string;
  service: CrudLike<T>;
  fields: FieldConfig<T>[];
  previewKey: keyof T & string;
  emptyRow: Partial<T>;
  orderBy?: string;
  ascending?: boolean;
}

export default function EntityManager<T extends { id: number }>({ title, service, fields, previewKey, emptyRow, orderBy = 'order_index', ascending = true }: Props<T>) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<T> | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const refresh = useCallback(() => {
    service.list(orderBy, ascending).then(setItems).catch((e) => setError(String(e))).finally(() => setLoading(false));
  }, [service, orderBy, ascending]);

  useEffect(() => {
    refresh();
    return service.subscribe(refresh);
  }, [refresh, service]);

  const handleSave = async () => {
    if (!editing) return;
    setSaving(true);
    setError('');
    try {
      if ('id' in editing && editing.id) {
        await service.update(editing.id as never, editing);
      } else {
        await service.create(editing);
      }
      setEditing(null);
      refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'فشل الحفظ');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('هل أنت متأكد من الحذف؟ لا يمكن التراجع عن هذا الإجراء.')) return;
    try {
      await service.remove(id as never);
      refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'فشل الحذف');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
        <button
          onClick={() => setEditing({ ...emptyRow })}
          className="flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-md text-sm font-bold hover:opacity-90"
        >
          <Plus className="w-4 h-4" />إضافة عنصر
        </button>
      </div>

      {error && <div className="bg-red-50 text-red-700 p-3 rounded-md text-sm mb-4">{error}</div>}

      {loading ? (
        <Loader2 className="w-6 h-6 animate-spin text-accent" />
      ) : items.length === 0 ? (
        <div className="text-center text-gray-400 border border-dashed rounded-md py-10">لا توجد عناصر بعد</div>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between bg-white border border-gray-200 rounded-md p-4">
              <span className="text-sm text-gray-800 truncate flex-1">{String(item[previewKey] ?? '')}</span>
              <div className="flex items-center gap-2 shrink-0 ms-4">
                <button onClick={() => setEditing(item)} className="p-2 text-gray-500 hover:text-accent" aria-label="تعديل"><Pencil className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(item.id)} className="p-2 text-gray-500 hover:text-red-600" aria-label="حذف"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setEditing(null)}>
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h4 className="font-bold text-lg">{'id' in editing && editing.id ? 'تعديل العنصر' : 'عنصر جديد'}</h4>
              <button onClick={() => setEditing(null)} aria-label="إغلاق"><X className="w-5 h-5 text-gray-400" /></button>
            </div>

            <div className="space-y-4">
              {fields.map((f) => (
                <div key={f.key}>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">{f.label}</label>
                  {f.type === 'textarea' ? (
                    <textarea
                      rows={3}
                      required={f.required}
                      value={(editing[f.key] as string) ?? ''}
                      onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-accent outline-none text-sm"
                    />
                  ) : f.type === 'icon' ? (
                    <select
                      value={(editing[f.key] as string) ?? ''}
                      onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-accent outline-none text-sm"
                    >
                      <option value="">بدون</option>
                      {Object.keys(ICONS).map((name) => <option key={name} value={name}>{name}</option>)}
                    </select>
                  ) : f.type === 'number' || f.type === 'rating' ? (
                    <input
                      type="number"
                      required={f.required}
                      min={f.type === 'rating' ? 1 : undefined}
                      max={f.type === 'rating' ? 5 : undefined}
                      value={(editing[f.key] as number) ?? ''}
                      onChange={(e) => setEditing({ ...editing, [f.key]: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-accent outline-none text-sm"
                    />
                  ) : (
                    <input
                      type="text"
                      required={f.required}
                      value={(editing[f.key] as string) ?? ''}
                      onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-accent outline-none text-sm"
                    />
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={handleSave}
              disabled={saving}
              className="w-full mt-6 flex items-center justify-center gap-2 bg-accent text-white py-3 rounded-md font-bold hover:opacity-90 disabled:opacity-50"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              حفظ
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
