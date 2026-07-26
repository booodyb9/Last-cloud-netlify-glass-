import { useState } from 'react';
import EntityManager, { type FieldConfig } from './EntityManager';
import SiteSettingsForm from './SiteSettingsForm';
import ProseContentEditor from './ProseContentEditor';
import {
  faqsService, testimonialsService, servicesService, processStepsService,
  featuresService, heroSlidesService, trustedPartnersService, blogPostsService,
  projectTimelineStatsService, efficiencyStatsService, maintenanceTipsService,
} from '../../services/entityServices';
import type {
  Faq, Testimonial, Service, ProcessStep, Feature, HeroSlide, TrustedPartner, BlogPost,
  ProjectTimelineStat, EfficiencyStat, MaintenanceTip,
} from '../../types';

const TABS = [
  'الإعدادات العامة', 'الخدمات', 'المميزات', 'خطوات العمل',
  'الأسئلة الشائعة', 'آراء العملاء', 'صور الهيرو', 'الشركاء', 'المدونة',
  'إحصائيات المشاريع', 'إحصائيات الكفاءة', 'نصائح الصيانة', 'نصوص الصفحات',
] as const;

export default function ContentManager() {
  const [tab, setTab] = useState<typeof TABS[number]>(TABS[0]);

  const serviceFields: FieldConfig<Service>[] = [
    { key: 'title', label: 'العنوان', type: 'text', required: true },
    { key: 'description', label: 'الوصف', type: 'textarea', required: true },
    { key: 'icon', label: 'الأيقونة', type: 'icon' },
    { key: 'image', label: 'رابط الصورة', type: 'url' },
    { key: 'order_index', label: 'الترتيب', type: 'number' },
  ];
  const featureFields: FieldConfig<Feature>[] = [
    { key: 'title', label: 'العنوان', type: 'text', required: true },
    { key: 'description', label: 'الوصف', type: 'textarea', required: true },
    { key: 'icon', label: 'الأيقونة', type: 'icon' },
    { key: 'order_index', label: 'الترتيب', type: 'number' },
  ];
  const processFields: FieldConfig<ProcessStep>[] = [
    { key: 'title', label: 'العنوان', type: 'text', required: true },
    { key: 'description', label: 'الوصف', type: 'textarea', required: true },
    { key: 'icon', label: 'الأيقونة', type: 'icon' },
    { key: 'order_index', label: 'الترتيب', type: 'number' },
  ];
  const faqFields: FieldConfig<Faq>[] = [
    { key: 'question', label: 'السؤال', type: 'text', required: true },
    { key: 'answer', label: 'الإجابة', type: 'textarea', required: true },
    { key: 'order_index', label: 'الترتيب', type: 'number' },
  ];
  const testimonialFields: FieldConfig<Testimonial>[] = [
    { key: 'name', label: 'الاسم', type: 'text', required: true },
    { key: 'role', label: 'الصفة/المشروع', type: 'text' },
    { key: 'content', label: 'الرأي', type: 'textarea', required: true },
    { key: 'rating', label: 'التقييم (1-5)', type: 'rating' },
    { key: 'order_index', label: 'الترتيب', type: 'number' },
  ];
  const heroSlideFields: FieldConfig<HeroSlide>[] = [
    { key: 'image_url', label: 'رابط الصورة', type: 'url', required: true },
    { key: 'alt_text', label: 'وصف الصورة (Alt)', type: 'text' },
    { key: 'order_index', label: 'الترتيب', type: 'number' },
  ];
  const partnerFields: FieldConfig<TrustedPartner>[] = [
    { key: 'name', label: 'اسم الشريك', type: 'text', required: true },
    { key: 'logo_url', label: 'رابط الشعار', type: 'url', required: true },
    { key: 'order_index', label: 'الترتيب', type: 'number' },
  ];
  const blogFields: FieldConfig<BlogPost>[] = [
    { key: 'title', label: 'العنوان', type: 'text', required: true },
    { key: 'excerpt', label: 'مقتطف', type: 'textarea' },
    { key: 'body', label: 'المحتوى الكامل (HTML)', type: 'textarea', required: true },
    { key: 'category', label: 'التصنيف', type: 'text' },
    { key: 'cover_image', label: 'صورة الغلاف', type: 'url' },
  ];
  const timelineFields: FieldConfig<ProjectTimelineStat>[] = [
    { key: 'label', label: 'اسم الخدمة', type: 'text', required: true },
    { key: 'days', label: 'متوسط أيام التنفيذ', type: 'number', required: true },
    { key: 'order_index', label: 'الترتيب', type: 'number' },
  ];
  const efficiencyFields: FieldConfig<EfficiencyStat>[] = [
    { key: 'year', label: 'السنة', type: 'text', required: true },
    { key: 'efficiency', label: 'كفاءة المواد (%)', type: 'number', required: true },
    { key: 'savings', label: 'توفير التكلفة (%)', type: 'number', required: true },
    { key: 'order_index', label: 'الترتيب', type: 'number' },
  ];
  const maintenanceFields: FieldConfig<MaintenanceTip>[] = [
    { key: 'title', label: 'العنوان', type: 'text', required: true },
    { key: 'content', label: 'النص', type: 'textarea', required: true },
    { key: 'icon', label: 'الأيقونة', type: 'icon' },
    { key: 'order_index', label: 'الترتيب', type: 'number' },
  ];

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-200 pb-4">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors ${
              tab === t ? 'bg-accent text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'الإعدادات العامة' && <SiteSettingsForm />}
      {tab === 'الخدمات' && <EntityManager title="الخدمات" service={servicesService} fields={serviceFields} previewKey="title" emptyRow={{ order_index: 0 }} />}
      {tab === 'المميزات' && <EntityManager title="المميزات" service={featuresService} fields={featureFields} previewKey="title" emptyRow={{ order_index: 0 }} />}
      {tab === 'خطوات العمل' && <EntityManager title="خطوات العمل" service={processStepsService} fields={processFields} previewKey="title" emptyRow={{ order_index: 0 }} />}
      {tab === 'الأسئلة الشائعة' && <EntityManager title="الأسئلة الشائعة" service={faqsService} fields={faqFields} previewKey="question" emptyRow={{ order_index: 0 }} />}
      {tab === 'آراء العملاء' && <EntityManager title="آراء العملاء" service={testimonialsService} fields={testimonialFields} previewKey="name" emptyRow={{ order_index: 0, rating: 5 }} />}
      {tab === 'صور الهيرو' && <EntityManager title="صور الهيرو" service={heroSlidesService} fields={heroSlideFields} previewKey="image_url" emptyRow={{ order_index: 0 }} />}
      {tab === 'الشركاء' && <EntityManager title="الشركاء" service={trustedPartnersService} fields={partnerFields} previewKey="name" emptyRow={{ order_index: 0 }} />}
      {tab === 'المدونة' && <EntityManager title="مقالات المدونة" service={blogPostsService} fields={blogFields} previewKey="title" emptyRow={{ published: true }} orderBy="published_at" ascending={false} />}
      {tab === 'إحصائيات المشاريع' && <EntityManager title="إحصائيات مدة التنفيذ" service={projectTimelineStatsService} fields={timelineFields} previewKey="label" emptyRow={{ order_index: 0, days: 0 }} />}
      {tab === 'إحصائيات الكفاءة' && <EntityManager title="إحصائيات الكفاءة والتوفير" service={efficiencyStatsService} fields={efficiencyFields} previewKey="year" emptyRow={{ order_index: 0, efficiency: 0, savings: 0 }} />}
      {tab === 'نصائح الصيانة' && <EntityManager title="نصائح الصيانة" service={maintenanceTipsService} fields={maintenanceFields} previewKey="title" emptyRow={{ order_index: 0 }} />}
      {tab === 'نصوص الصفحات' && <ProseContentEditor />}
    </div>
  );
}
