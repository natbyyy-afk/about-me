import { createClient } from "@supabase/supabase-js";

export function supabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Faltan las variables de Supabase. Configura .env.local.");
  return createClient(url, key);
}
