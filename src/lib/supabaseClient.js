import { createClient } from '@supabase/supabase-js';

// Vite-specific environment variable access
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

// CRITICAL: Expose to window for the "Process Guardian" to verify in console
window.supabase = supabase;