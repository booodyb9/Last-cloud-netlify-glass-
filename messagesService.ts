import { supabase } from '../lib/supabase';
import type { Message } from '../types';

export interface NewMessageInput {
  name: string;
  phone: string;
  message: string;
  service?: string;
  /** Honeypot: must stay empty. Bots fill every field; humans never see it (hidden via CSS). */
  hp?: string;
}

// Mirrors the CHECK constraints in supabase/migrations/0001_security_hardening.sql —
// validate client-side for instant UX feedback, but the DB is the real enforcement.
const LIMITS = { name: 120, phone: 30, message: 4000, service: 120 } as const;

export function validateNewMessage(input: NewMessageInput): string | null {
  if (!input.name.trim() || input.name.length > LIMITS.name) return 'الاسم مطلوب (حتى 120 حرف)';
  if (!input.phone.trim() || input.phone.length > LIMITS.phone) return 'رقم الجوال غير صالح';
  if (!input.message.trim() || input.message.length > LIMITS.message) return 'الرسالة مطلوبة (حتى 4000 حرف)';
  if (input.service && input.service.length > LIMITS.service) return 'قيمة الخدمة طويلة جداً';
  return null;
}

export const messagesService = {
  async submit(input: NewMessageInput): Promise<void> {
    const validationError = validateNewMessage(input);
    if (validationError) throw new Error(validationError);

    const { error } = await supabase.from('messages').insert({
      name: input.name.trim(),
      phone: input.phone.trim(),
      message: input.message.trim(),
      service: input.service?.trim() || null,
      hp: input.hp || null,
    });
    if (error) throw error;
  },

  async list(): Promise<Message[]> {
    const { data, error } = await supabase.from('messages').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return (data ?? []).map((m) => ({
      id: m.id,
      name: m.name,
      phone: m.phone,
      service: m.service,
      message: m.message,
      createdAt: m.created_at,
      is_read: m.is_read,
    }));
  },

  async markRead(id: number, isRead = true): Promise<void> {
    const { error } = await supabase.from('messages').update({ is_read: isRead }).eq('id', id);
    if (error) throw error;
  },

  async remove(id: number): Promise<void> {
    const { error } = await supabase.from('messages').delete().eq('id', id);
    if (error) throw error;
  },
};
