import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("GUARDIAN_FATAL: Supabase credentials missing from .env");
}

/**
 * The core Auditor connection.
 * PersistSession is enabled to maintain the "Senior Auditor" auth state.
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
});

/**
 * Guardian Realtime Listener logic.
 * Call this from components to listen for AI verdict updates.
 */
export const subscribeToAuditUpdates = (projectId, onUpdate) => {
  return supabase
    .channel(`project-audit:${projectId}`)
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'quality_checkpoints',
        filter: `project_id=eq.${projectId}`
      },
      (payload) => onUpdate(payload.new)
    )
    .subscribe();
};