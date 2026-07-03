const SUPABASE_URL = "https://jkkuroijwvvwnwljanev.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impra3Vyb2lqd3Z2d253bGphbmV2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMwODY2MTgsImV4cCI6MjA5ODY2MjYxOH0.i-tCqA1paxH_sj-dXzZaCjH3fON2PMSP_5Yyxq0rTis";

const isSupabaseConfigured = () => (
    typeof window.supabase !== "undefined" &&
    SUPABASE_ANON_KEY &&
    !SUPABASE_ANON_KEY.includes("PASTE_")
);

const supabaseClient = isSupabaseConfigured()
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;
