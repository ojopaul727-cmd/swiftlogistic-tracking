
const SUPABASE_URL = "https://qpqyowyfeutvipgkehkl.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_IMakGFs12MoJUqSZT8rlfw_GYitY-vz";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

console.log("Swiftlogistic database connection configured.");
