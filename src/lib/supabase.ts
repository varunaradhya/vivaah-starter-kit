import { createClient } from '@supabase/supabase-js';

// Supabase client wrapper – reads credentials from environment variables.
// Add the values to a .env.local file based on .env.example.
// NEXT_PUBLIC_SUPABASE_URL – your Supabase project URL
// NEXT_PUBLIC_SUPABASE_ANON_KEY – the anon/public key (client‑side)
// SUPABASE_SERVICE_ROLE_KEY – server‑side key for privileged actions (keep it secret)

// Supabase client wrapper – reads credentials from environment variables.
// Add the values to a .env.local file based on .env.example.
// NEXT_PUBLIC_SUPABASE_URL – your Supabase project URL
// NEXT_PUBLIC_SUPABASE_ANON_KEY – the anon/public key (client‑side)
// SUPABASE_SERVICE_ROLE_KEY – server‑side key for privileged actions (keep it secret)

// Provide safe placeholder defaults so the client can be instantiated even when env vars are missing.
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://YOUR-PROJECT-ID.supabase.co';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'anon-public-key';
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || '';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Helper for server‑side privileged actions (e.g., admin queries, RLS bypass).
// If a service‑role key is not provided (e.g., during local development), fall back to the anon key
// to avoid the "supabaseKey is required" runtime error.
export const supabaseAdmin = SERVICE_ROLE_KEY
  ? createClient(SUPABASE_URL, SERVICE_ROLE_KEY)
  : createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
