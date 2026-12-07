// supabaseUrl points at the Cloudflare Worker proxy (proxy/worker.js), because
// some Indian networks block *.supabase.co. Real project: nxwjdpzlczbwgxygzjkh.supabase.co
// Fill these in from Supabase → Project Settings → API Keys (see SETUP.md).
// Both values are safe to publish: your data is protected by Row Level Security,
// and the Gemini key lives only on the server.
window.STUDY_BUDDY_CONFIG = {
  supabaseUrl: "https://study-buddy-api.prathikathamizharasu.workers.dev",
  supabaseAnonKey: "sb_publishable_08KcnA8fb4nR8bgiun2CJA_a5QwKZDp",
  googleSignIn: false       // set to true after you turn on Google in Supabase (optional)
};
