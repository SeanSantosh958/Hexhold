import { createClient } from "@supabase/supabase-js";

const env = import.meta.env as Record<string, string | undefined>;
const url = env.VITE_SUPABASE_URL || "https://fukpiefuctmptlsfiipx.supabase.co";
const key = env.VITE_SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_ANON_KEY || "sb_publishable_FqFlFXWpz2_M4IQPxQ_bQw_NnIP3pnF";
const T = "hex_state";

export function initHexNet() {
  if ((window as any).HexNet) return;
  if (url && key) {
  const sb: any = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  let seq = 0;
  let applied = 0;
  const fetchAll = async (code: string) => {
    const { data, error } = await sb.from(T).select("k,v").eq("code", code);
    if (error) throw error;
    if (!data || !data.length) return null;
    const o: Record<string, string> = {};
    data.forEach((r: any) => { o[r.k] = r.v; });
    return o;
  };
  (window as any).HexNet = {
    async load(code: string) {
      const id = ++seq;
      const o = await fetchAll(code);
      if (id > applied) applied = id;
      return o;
    },
    async create(code: string, obj: Record<string, string>) {
      const rows = Object.keys(obj).map((k) => ({ code, k, v: obj[k] }));
      const { error } = await sb.from(T).insert(rows);
      if (error) { if (error.code === "23505") return false; throw error; }
      return true;
    },
    async update(code: string, patch: Record<string, string>) {
      const rows = Object.keys(patch).map((k) => ({ code, k, v: patch[k] }));
      const { error } = await sb.from(T).upsert(rows, { onConflict: "code,k" });
      if (error) throw error;
    },
    async claim(code: string, k: string, v: string) {
      const ins = await sb.from(T).insert({ code, k, v });
      if (!ins.error) return true;
      if (ins.error.code !== "23505") throw ins.error;
      const up = await sb.from(T).update({ v }).eq("code", code).eq("k", k).eq("v", "null").select("k");
      if (up.error) throw up.error;
      return !!(up.data && up.data.length);
    },
    subscribe(code: string, cb: (o: Record<string, string> | null) => void) {
      let stop = false;
      let timer: any = null;
      const pull = async () => {
        if (stop) return;
        const id = ++seq;
        try {
          const o = await fetchAll(code);
          if (stop || id < applied) return;
          applied = id;
          cb(o);
        } catch (e) { /* retried by the interval */ }
      };
      const soon = () => { clearTimeout(timer); timer = setTimeout(pull, 60); };
      const ch = sb
        .channel("hex-" + code)
        .on("postgres_changes", { event: "*", schema: "public", table: T, filter: "code=eq." + code }, soon)
        .subscribe();
      const iv = setInterval(pull, 5000);
      const vis = () => { if (!document.hidden) pull(); };
      document.addEventListener("visibilitychange", vis);
      pull();
      return () => {
        stop = true;
        clearTimeout(timer);
        clearInterval(iv);
        document.removeEventListener("visibilitychange", vis);
        sb.removeChannel(ch);
      };
    },
  };
}

export {};
