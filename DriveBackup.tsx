import { useState, useEffect, useCallback } from 'react';
import { Cloud, Loader2, ExternalLink, AlertTriangle, RefreshCw } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { messagesService } from '../../services/messagesService';
import { contentService } from '../../services/contentService';
import {
  faqsService, testimonialsService, servicesService, processStepsService,
  featuresService, heroSlidesService, trustedPartnersService, blogPostsService, projectsService,
} from '../../services/entityServices';
import { siteSettingsService } from '../../services/siteSettingsService';

const DRIVE_UPLOAD_URL = 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart';
const DRIVE_LIST_URL = "https://www.googleapis.com/drive/v3/files?q=name contains 'riyadh-glass-backup' and trashed=false&orderBy=createdTime desc&fields=files(id,name,createdTime,webViewLink)&pageSize=10";

interface DriveFile { id: string; name: string; createdTime: string; webViewLink: string; }

async function collectBackupData() {
  const [messages, contents, faqs, testimonials, services, processSteps, features, heroSlides, trustedPartners, blogPosts, projects, settings] =
    await Promise.all([
      messagesService.list(),
      contentService.list(),
      faqsService.list(), testimonialsService.list(), servicesService.list(),
      processStepsService.list(), featuresService.list(), heroSlidesService.list(),
      trustedPartnersService.list(), blogPostsService.list(), projectsService.list(),
      siteSettingsService.get(),
    ]);
  return {
    exportedAt: new Date().toISOString(),
    messages, contents, faqs, testimonials, services, processSteps, features,
    heroSlides, trustedPartners, blogPosts, projects, settings,
  };
}

async function uploadToDrive(accessToken: string, data: object) {
  const filename = `riyadh-glass-backup-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.json`;
  const metadata = { name: filename, mimeType: 'application/json' };
  const boundary = '-------backupBoundary';
  const body =
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(metadata)}\r\n` +
    `--${boundary}\r\nContent-Type: application/json\r\n\r\n${JSON.stringify(data, null, 2)}\r\n--${boundary}--`;

  const res = await fetch(DRIVE_UPLOAD_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': `multipart/related; boundary=${boundary}` },
    body,
  });

  if (!res.ok) {
    if (res.status === 401 || res.status === 403) {
      throw new Error('انتهت صلاحية إذن Google Drive أو لم يتم منحه — سجّل الخروج وأعد تسجيل الدخول لمنح صلاحية Drive.');
    }
    throw new Error(`فشل الرفع إلى Google Drive (${res.status})`);
  }
  return res.json();
}

export default function DriveBackup() {
  const { accessToken, logout } = useAuth();
  const [backing, setBacking] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [history, setHistory] = useState<DriveFile[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const loadHistory = useCallback(async () => {
    if (!accessToken) return;
    setLoadingHistory(true);
    try {
      const res = await fetch(DRIVE_LIST_URL, { headers: { Authorization: `Bearer ${accessToken}` } });
      if (res.ok) {
        const json = await res.json();
        setHistory(json.files ?? []);
      }
    } catch {
      // non-fatal — history is a convenience list, not required for backup to work
    } finally {
      setLoadingHistory(false);
    }
  }, [accessToken]);

  useEffect(() => { loadHistory(); }, [loadHistory]);

  const handleBackup = async () => {
    setError('');
    setSuccess('');
    if (!accessToken) {
      setError('لا يوجد رمز وصول لـ Google Drive في هذه الجلسة. سجّل الخروج وأعد الدخول عبر Google لمنح الصلاحية من جديد.');
      return;
    }
    setBacking(true);
    try {
      const data = await collectBackupData();
      const file = await uploadToDrive(accessToken, data);
      setSuccess(`تم رفع النسخة الاحتياطية بنجاح: ${file.name}`);
      loadHistory();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'فشل النسخ الاحتياطي');
    } finally {
      setBacking(false);
    }
  };

  return (
    <div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">النسخ الاحتياطي إلى Google Drive</h3>
      <p className="text-xs text-gray-400 mb-6">
        ينشئ ملف JSON يحتوي كل بيانات الموقع (الرسائل، المشاريع، المحتوى، الإعدادات) ويرفعه إلى Google Drive الخاص بحسابك.
      </p>

      {!accessToken && (
        <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-md text-sm mb-6">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            لا يتوفر رمز وصول Google في هذه الجلسة (يُصدره Supabase فقط عند تسجيل الدخول مباشرة، وليس بعد تحديث الجلسة).
            سجّل الخروج ثم سجّل الدخول مرة أخرى عبر Google لتفعيل النسخ الاحتياطي.
            <br />يتطلب أيضاً تفعيل صلاحية <code dir="ltr">drive.file</code> على مزوّد Google في إعدادات Supabase Auth.
          </div>
        </div>
      )}

      {error && <div className="bg-red-50 text-red-700 p-3 rounded-md text-sm mb-4">{error}</div>}
      {success && <div className="bg-green-50 text-green-700 p-3 rounded-md text-sm mb-4">{success}</div>}

      <div className="flex gap-3 mb-8">
        <button
          onClick={handleBackup}
          disabled={backing || !accessToken}
          className="flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-md font-bold hover:opacity-90 disabled:opacity-50"
        >
          {backing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Cloud className="w-4 h-4" />}
          إنشاء نسخة احتياطية الآن
        </button>
        {!accessToken && (
          <button onClick={logout} className="flex items-center gap-2 border border-gray-300 text-gray-700 px-6 py-3 rounded-md font-bold hover:bg-gray-50">
            <RefreshCw className="w-4 h-4" />تسجيل الخروج لإعادة الربط
          </button>
        )}
      </div>

      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-bold text-gray-700">النسخ السابقة</h4>
        <button onClick={loadHistory} className="text-xs text-accent font-bold" disabled={loadingHistory}>تحديث</button>
      </div>
      {loadingHistory ? (
        <Loader2 className="w-5 h-5 animate-spin text-accent" />
      ) : history.length === 0 ? (
        <div className="text-sm text-gray-400 border border-dashed rounded-md py-6 text-center">لا توجد نسخ سابقة</div>
      ) : (
        <div className="space-y-2">
          {history.map((f) => (
            <a key={f.id} href={f.webViewLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between border border-gray-200 rounded-md p-3 text-sm hover:border-accent transition-colors">
              <span className="truncate">{f.name}</span>
              <span className="flex items-center gap-2 text-gray-400 text-xs shrink-0 ms-3">
                {new Date(f.createdTime).toLocaleDateString('ar-SA')}<ExternalLink className="w-3.5 h-3.5" />
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
