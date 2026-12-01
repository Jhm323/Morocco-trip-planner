import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Some dashboard screens show the REST endpoint; the client needs the bare project URL.
export const normalizeProjectUrl = (raw: string): string => raw.trim().replace(/\/rest\/v1\/?$/, "").replace(/\/+$/, "");

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// Without env vars the app runs in local-only mode (handy for development).
export const supabase: SupabaseClient | null = url && key ? createClient(normalizeProjectUrl(url), key.trim()) : null;
