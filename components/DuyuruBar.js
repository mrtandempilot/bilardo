import { getDuyurular } from "@/lib/announcements";
import DuyuruBarClient from "./DuyuruBarClient";

// En üstteki duyuru şeridi: sabitlenmiş duyurular sırayla döner; sabit yoksa görünmez
export default async function DuyuruBar() {
  const sabitler = (await getDuyurular(20)).filter((d) => d.sabit).map((d) => ({ id: d.id, baslik: d.baslik }));
  if (!sabitler.length) return null;
  return <DuyuruBarClient items={sabitler} />;
}
