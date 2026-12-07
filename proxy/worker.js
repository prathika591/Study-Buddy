// Study Buddy → Supabase proxy (Cloudflare Worker, free plan).
// Some Indian ISPs block *.supabase.co, so the app talks to this worker
// instead, and the worker forwards every request (login, database, edge
// functions, realtime) to your real Supabase project.
const SUPABASE_HOST = "nxwjdpzlczbwgxygzjkh.supabase.co"; // your project

export default {
  async fetch(request) {
    const url = new URL(request.url);
    url.hostname = SUPABASE_HOST;
    url.protocol = "https:";
    url.port = "";
    return fetch(new Request(url, request));
  },
};
