/**
 * Optional Supabase Sync Adapter
 *
 * By default, the Digital Marketing Academy operates in Local-First mode
 * using browser localStorage with full JSON export/import backup.
 *
 * To enable cloud sync across devices using Supabase's free tier:
 * 1. Create a free project at https://supabase.com
 * 2. Run the SQL schema in /supabase/schema.sql in the Supabase SQL Editor
 * 3. Copy .env.example to .env and fill VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
 * 4. Install @supabase/supabase-js and wire the calls below
 */
import { LMSState } from '../types/lms';

export interface BackendStatus {
  configured: boolean;
  provider: 'localStorage' | 'supabase';
  message: string;
}

export function getBackendStatus(): BackendStatus {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

  if (url && key) {
    return {
      configured: true,
      provider: 'supabase',
      message: 'Supabase environment variables detected. Cloud sync adapter is ready to connect.',
    };
  }

  return {
    configured: false,
    provider: 'localStorage',
    message:
      'Running in Local-First mode (zero setup required). All progress, notes, quizzes, assignments, and portfolio drafts persist in your browser. Use Settings → Backup & Restore to export JSON anytime.',
  };
}

export async function syncStateToCloud(_userId: string, _state: LMSState): Promise<{ ok: boolean; note: string }> {
  const status = getBackendStatus();
  if (!status.configured) {
    return {
      ok: false,
      note: 'Supabase credentials are not configured in .env. Data remains safely saved locally.',
    };
  }
  // Placeholder hook for real Supabase upsert when project installs @supabase/supabase-js
  return {
    ok: true,
    note: 'Adapter ready: call supabase.from("lms_states").upsert({ user_id, payload: state }).',
  };
}
