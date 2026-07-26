import { supabase } from '../lib/supabase';

/**
 * Server-verified admin check. Relies on the `admins_select_own` RLS policy
 * (auth.uid() = user_id) — a non-admin querying this can only ever see
 * their own (absent) row, never anyone else's. This is a UI convenience
 * flag only; real write authorization is enforced independently by RLS on
 * contents/media/messages/projects (see supabase/migrations/0001_*.sql).
 */
export async function checkIsAdmin(userId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('admins')
    .select('user_id')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    console.error('Error checking admin status:', error);
    return false;
  }
  return !!data;
}

export async function signInWithGoogle(): Promise<void> {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${window.location.origin}/dashboard` },
  });
  if (error) console.error('Error signing in with Google:', error);
}

export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) console.error('Error signing out:', error);
}
