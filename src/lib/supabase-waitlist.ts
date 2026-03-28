import { createClient, SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client for the waitlist API.
 * Returns null if URL/key env vars are missing (caller falls back to console).
 */
export function getWaitlistSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const key = serviceKey || anonKey;

  if (!url || !key) return null;

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
