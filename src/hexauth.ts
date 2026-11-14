import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import type { User } from "@supabase/supabase-js";

type HexUser = { id: string; name: string; email: string };

function toHexUser(u: User | null | undefined): HexUser | null {
  if (!u) return null;
  const email = u.email ?? "";
  const md = (u.user_metadata ?? {}) as Record<string, unknown>;
  const name =
    (typeof md.full_name === "string" && md.full_name) ||
    (typeof md.name === "string" && md.name) ||
    email.split("@")[0] ||
    "";
  return { id: u.id, name, email };
}

export function initHexAuth() {
  const w = window as any;
  if (w.HexAuth) return;
  let current: HexUser | null = null;
  const listeners: Array<() => void> = [];
  const ready = supabase.auth.getSession().then(({ data }) => {
    current = toHexUser(data.session?.user);
  });
  supabase.auth.onAuthStateChange((_event, session) => {
    const next = toHexUser(session?.user);
    const changed = next?.id !== current?.id;
    current = next;
    if (changed) listeners.forEach((cb) => { try { cb(); } catch { /* ignore */ } });
  });
  w.HexAuth = {
    ready,
    user: () => current,
    signIn: async () => {
      const r = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
      if (r.error) throw new Error(r.error.message || "Sign-in failed");
    },
    signOut: async () => {
      const { error } = await supabase.auth.signOut();
      if (error) throw new Error(error.message);
    },
    onChange: (cb: () => void) => { listeners.push(cb); },
    rpc: async (fn: string, args?: Record<string, unknown>) => {
      const { data, error } = await (supabase.rpc as any)(fn, args);
      if (error) throw new Error(error.message);
      return data;
    },
  };
}
