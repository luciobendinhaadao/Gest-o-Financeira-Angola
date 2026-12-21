import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://lmxlxqcmgszyzqjgpyyf.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_yQ_rsgeKPVmCdMOQq7gV4A_AHvQtdnz";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
});
