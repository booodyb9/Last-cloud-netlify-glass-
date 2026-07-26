import { useEffect, useState, useCallback } from 'react';
import { Trash2, Mail, MailOpen, Loader2, Phone } from 'lucide-react';
import { messagesService } from '../../services/messagesService';
import type { Message } from '../../types';

export default function Messages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [error, setError] = useState('');

  const refresh = useCallback(() => {
    messagesService.list().then(setMessages).catch((e) => setError(String(e))).finally(() => setLoading(false));
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const toggleRead = async (m: Message) => {
    await messagesService.markRead(m.id, !m.is_read);
    refresh();
  };

  const remove = async (id: number) => {
    if (!confirm('حذف هذه الرسالة نهائياً؟')) return;
    await messagesService.remove(id);
    refresh();
  };

  const visible = filter === 'unread' ? messages.filter((m) => !m.is_read) : messages;
  const unreadCount = messages.filter((m) => !m.is_read).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">الرسائل الواردة</h3>
        <div className="flex gap-2">
          <button onClick={() => setFilter('all')} className={`px-3 py-1.5 text-xs font-bold rounded-md ${filter === 'all' ? 'bg-accent text-white' : 'bg-gray-100 text-gray-600'}`}>الكل ({messages.length})</button>
          <button onClick={() => setFilter('unread')} className={`px-3 py-1.5 text-xs font-bold rounded-md ${filter === 'unread' ? 'bg-accent text-white' : 'bg-gray-100 text-gray-600'}`}>غير مقروءة ({unreadCount})</button>
        </div>
      </div>

      {error && <div className="bg-red-50 text-red-700 p-3 rounded-md text-sm mb-4">{error}</div>}

      {loading ? (
        <Loader2 className="w-6 h-6 animate-spin text-accent" />
      ) : visible.length === 0 ? (
        <div className="text-center text-gray-400 border border-dashed rounded-md py-10">لا توجد رسائل</div>
      ) : (
        <div className="space-y-3">
          {visible.map((m) => (
            <div key={m.id} className={`border rounded-md p-4 ${m.is_read ? 'bg-white border-gray-200' : 'bg-accent/5 border-accent/30'}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-gray-900">{m.name}</span>
                    {m.service && <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{m.service}</span>}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500 mb-2" dir="ltr">
                    <Phone className="w-3 h-3" />{m.phone}
                  </div>
                  <p className="text-sm text-gray-700 whitespace-pre-wrap">{m.message}</p>
                  <div className="text-[10px] text-gray-400 mt-2">{new Date(m.createdAt).toLocaleString('ar-SA')}</div>
                </div>
                <div className="flex flex-col gap-2 shrink-0">
                  <button onClick={() => toggleRead(m)} className="p-2 text-gray-500 hover:text-accent" aria-label="تبديل حالة القراءة">
                    {m.is_read ? <MailOpen className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                  </button>
                  <button onClick={() => remove(m.id)} className="p-2 text-gray-500 hover:text-red-600" aria-label="حذف">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
