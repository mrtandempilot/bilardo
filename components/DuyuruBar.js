import { getDuyurular } from "@/lib/announcements";
import DuyuruBarClient from "./DuyuruBarClient";

// En üstteki duyuru şeridi: yalnızca sabitlenmiş bir duyuru varsa görünür
export default async function DuyuruBar() {
  const [d] = await getDuyurular(1);
  if (!d || !d.sabit) return null;
  return <DuyuruBarClient id={d.id} baslik={d.baslik} />;
}
