import { supabase } from '../lib/supabase';

/**
 * Generic Supabase-backed CRUD service. Components/contexts should call
 * these methods instead of `supabase.from(table)` directly — this is the
 * "database services" layer separating UI from data access. One factory
 * instead of near-identical hand-written service files per table.
 */
export function createCrudService<T extends { id: number | string }>(table: string) {
  return {
    async list(orderBy = 'order_index', ascending = true): Promise<T[]> {
      const { data, error } = await supabase.from(table).select('*').order(orderBy, { ascending });
      if (error) throw error;
      return (data ?? []) as T[];
    },

    async getBySlug(slug: string): Promise<T | null> {
      const { data, error } = await supabase.from(table).select('*').eq('slug', slug).maybeSingle();
      if (error) throw error;
      return data as T | null;
    },

    async getById(id: T['id']): Promise<T | null> {
      const { data, error } = await supabase.from(table).select('*').eq('id', id).maybeSingle();
      if (error) throw error;
      return data as T | null;
    },

    async create(payload: Partial<T>): Promise<T> {
      const { data, error } = await supabase.from(table).insert(payload).select().single();
      if (error) throw error;
      return data as T;
    },

    async update(id: T['id'], payload: Partial<T>): Promise<T> {
      const { data, error } = await supabase.from(table).update(payload).eq('id', id).select().single();
      if (error) throw error;
      return data as T;
    },

    async remove(id: T['id']): Promise<void> {
      const { error } = await supabase.from(table).delete().eq('id', id);
      if (error) throw error;
    },

    /** Realtime subscription helper — returns an unsubscribe function. */
    subscribe(onChange: () => void) {
      const channel = supabase
        .channel(`${table}-realtime`)
        .on('postgres_changes', { event: '*', schema: 'public', table }, onChange)
        .subscribe();
      return () => {
        supabase.removeChannel(channel);
      };
    },
  };
}
