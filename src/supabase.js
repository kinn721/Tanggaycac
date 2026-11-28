import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://pbzdlpyqnkrtwzbikbjn.supabase.co";

const supabaseKey = "sb_publishable_gUyTvVQdoJNm3iWP-NnGDQ_LMv8ihK4";

export const supabase = createClient(supabaseUrl, supabaseKey);
