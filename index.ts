// ── Original types (unchanged, still used by Dashboard/Messages/Media) ──
export interface Message {
  id: number;
  name: string;
  phone: string;
  service?: string;
  message: string;
  createdAt: string;
  is_read?: boolean;
}

export interface Content {
  id: number;
  key: string;
  title: string;
  body: string;
  type: string;
}

export interface MediaFile {
  id: number;
  name: string;
  url: string;
  storage_path: string;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  category: string;
  description: string;
  image: string;
  class_name: string | null;
  order_index: number;
}

// ── New typed CMS entities (supabase/migrations/0002_typed_cms_entities.sql) ──
export interface Faq {
  id: number;
  question: string;
  answer: string;
  order_index: number;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string | null;
  content: string;
  rating: number;
  order_index: number;
}

export interface Service {
  id: number;
  slug: string;
  title: string;
  description: string;
  icon: string | null;
  image: string | null;
  order_index: number;
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: string | null;
  order_index: number;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string | null;
  order_index: number;
}

export interface HeroSlide {
  id: number;
  image_url: string;
  alt_text: string | null;
  order_index: number;
}

export interface TrustedPartner {
  id: number;
  name: string;
  logo_url: string;
  order_index: number;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string | null;
  body: string;
  category: string | null;
  cover_image: string | null;
  published: boolean;
  published_at: string;
}

export interface SiteSettings {
  id: number;
  phone: string;
  whatsapp_number: string;
  whatsapp_default_message: string;
  email: string;
  address: string;
  working_hours: string;
  maps_embed_url: string | null;
  seo_default_title: string;
  seo_default_description: string;
  seo_default_keywords: string;
  google_site_verification: string | null;
  site_domain: string;
  social_links: Record<string, string>;
}

export interface ProjectTimelineStat {
  id: number;
  label: string;
  days: number;
  order_index: number;
}

export interface EfficiencyStat {
  id: number;
  year: string;
  efficiency: number;
  savings: number;
  order_index: number;
}

export interface MaintenanceTip {
  id: number;
  title: string;
  content: string;
  icon: string | null;
  order_index: number;
}
