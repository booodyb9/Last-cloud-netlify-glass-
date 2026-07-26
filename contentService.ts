import { supabase } from '../lib/supabase';
import type { Content } from '../types';

/**
 * `contents` is now scoped to freeform prose/page-builder blocks only
 * (hero_content, contact_content, *_intro, and DynamicPage's page_* rows).
 * Repeatable structured lists (FAQ, testimonials, services, etc.) live in
 * their own typed tables — see entityServices.ts. Don't add new JSON-blob
 * list content here; add a typed table instead (see
 * supabase/migrations/0002_typed_cms_entities.sql for the pattern).
 */
export const contentService = {
  async list(): Promise<Content[]> {
    const { data, error } = await supabase.from('contents').select('*');
    if (error) throw error;
    return (data ?? []) as Content[];
  },

  subscribe(onChange: () => void) {
    const channel = supabase
      .channel('contents-realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'contents' }, onChange)
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  },
};
