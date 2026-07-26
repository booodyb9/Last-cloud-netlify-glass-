import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, Edit3, Cloud, Image, Mail, Upload, FileText } from 'lucide-react';
import Messages from '../components/dashboard/Messages';
import MediaLibrary from '../components/dashboard/MediaLibrary';
import DriveBackup from '../components/dashboard/DriveBackup';
import ContentManager from '../components/dashboard/ContentManager';
import PagesManager from '../components/dashboard/PagesManager';
import BulkGalleryUpload from '../components/dashboard/BulkGalleryUpload';

type Tab = 'messages' | 'content' | 'pages' | 'drive' | 'media' | 'bulk';

const NAV_ITEMS: { id: Tab; label: string; icon: typeof Mail }[] = [
  { id: 'messages', label: 'الرسائل', icon: Mail },
  { id: 'content', label: 'إدارة المحتوى', icon: Edit3 },
  { id: 'pages', label: 'إدارة الصفحات', icon: FileText },
  { id: 'media', label: 'مكتبة الوسائط', icon: Image },
  { id: 'bulk', label: 'رفع متعدد للمشاريع', icon: Upload },
  { id: 'drive', label: 'النسخ الاحتياطي', icon: Cloud },
];

export default function Dashboard() {
  const { user, loading, signInWithGoogle, logout, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('messages');

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">جاري التحميل...</div>;
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">لوحة التحكم</h2>
          {!user ? (
            <>
              <p className="text-gray-600 mb-8">الرجاء تسجيل الدخول للوصول إلى لوحة التحكم</p>
              <button onClick={signInWithGoogle} className="w-full bg-accent text-white py-3 px-4 rounded-md hover:opacity-90 transition-opacity font-bold">
                تسجيل الدخول باستخدام حساب Google
              </button>
            </>
          ) : (
            <>
              <p className="text-red-600 mb-8 font-bold">ليس لديك صلاحية الدخول كمسؤول</p>
              <button onClick={logout} className="w-full bg-gray-200 text-gray-800 py-3 px-4 rounded-md hover:bg-gray-300 transition-colors font-bold">
                تسجيل الخروج
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-white shadow-md flex flex-col h-auto md:h-screen sticky top-0 z-10">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">لوحة تحكم الموقع</h1>
        </div>
        <nav className="p-4 flex-1 space-y-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold transition-colors ${
                activeTab === item.id ? 'bg-accent text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-200">
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg font-bold transition-colors">
            <LogOut className="w-5 h-5" />
            تسجيل الخروج
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'messages' && <Messages />}
          {activeTab === 'media' && <MediaLibrary />}
          {activeTab === 'bulk' && <BulkGalleryUpload />}
          {activeTab === 'drive' && <DriveBackup />}
          {activeTab === 'content' && <ContentManager />}
          {activeTab === 'pages' && <PagesManager />}
        </div>
      </main>
    </div>
  );
}
