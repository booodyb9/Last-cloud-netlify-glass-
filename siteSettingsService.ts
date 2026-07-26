import { supabase } from '../lib/supabase';
import type { SiteSettings } from '../types';

export const siteSettingsService = {
  async get(): Promise<SiteSettings> {
    const { data, error } = await supabase.from('site_settings').select('*').eq('id', 1).single();
    if (error) throw error;
    return data as SiteSettings;
  },

  async update(payload: Partial<SiteSettings>): Promise<SiteSettings> {
    const { data, error } = await supabase
      .from('site_settings')
      .update(payload)
      .eq('id', 1)
      .select()
      .single();
    if (error) throw error;
    return data as SiteSettings;
  },
};
