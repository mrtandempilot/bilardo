import { createClient } from "@supabase/supabase-js";

// Duyurular: yönetim panelinden eklenir, sitede dakikada bir yenilenir.
const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://qwyhefiduqxuhhkaogjv.supabase.co",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_8w1jhLr_G2pwMyHr1_tkKA_KrDpmwd-",
  {
    auth: { persistSession: false },
    global: { fetch: (url, opts = {}) => fetch(url, { ...opts, next: { revalidate: 60 }, signal: AbortSignal.timeout(6000) }) },
  }
);

export async function getDuyurular(limit = 50) {
  try {
    const { data, error } = await db
      .from("duyurular")
      .select("id, baslik, metin, sabit, created_at")
      .eq("aktif", true)
      .order("sabit", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error) return [];
    return data || [];
  } catch {
    return [];
  }
}

export const duyuruTarih = (iso) =>
  new Date(iso).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul" });
