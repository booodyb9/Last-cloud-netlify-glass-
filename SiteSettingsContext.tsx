import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import type { SiteSettings } from '../types';
import { siteSettingsService } from '../services/siteSettingsService';
import { createCrudService } from '../services/crudService';

// site_settings has no order_index; use its own tiny realtime helper.
const settingsRealtime = createCrudService<SiteSettings>('site_settings');

interface SiteSettingsContextType {
  settings: SiteSettings | null;
  loading: boolean;
}

const SiteSettingsContext = createContext<SiteSettingsContextType | undefined>(undefined);

export function SiteSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchSettings = useCallback(async () => {
    try {
      setSettings(await siteSettingsService.get());
    } catch (err) {
      console.error('Error fetching site settings:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
    return settingsRealtime.subscribe(fetchSettings);
  }, [fetchSettings]);

  return (
    <SiteSettingsContext.Provider value={{ settings, loading }}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

/**
 * Returns live settings once loaded, falling back to safe non-empty
 * defaults during the initial fetch so components never have to
 * null-check on first render.
 */
export function useSiteSettings(): SiteSettings {
  const context = useContext(SiteSettingsContext);
  if (context === undefined) {
    throw new Error('useSiteSettings must be used within a SiteSettingsProvider');
  }
  return context.settings ?? FALLBACK_SETTINGS;
}

const FALLBACK_SETTINGS: SiteSettings = {
  id: 1,
  phone: '',
  whatsapp_number: '',
  whatsapp_default_message: '',
  email: '',
  address: '',
  working_hours: '',
  maps_embed_url: null,
  seo_default_title: 'شركة زجاج الرياض',
  seo_default_description: '',
  seo_default_keywords: '',
  google_site_verification: null,
  site_domain: '',
  social_links: {},
};
