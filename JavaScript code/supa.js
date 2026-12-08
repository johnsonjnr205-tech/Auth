
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://dbsdmghpblnqrwzlhkze.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Su8sw5n_LSBcNsHN96KuEA_wWmE1dcB";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
