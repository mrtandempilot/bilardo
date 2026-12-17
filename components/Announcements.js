import { Megaphone, Pin, ChevronRight } from "lucide-react";
import { getDuyurular, duyuruTarih } from "@/lib/announcements";

export function DuyuruCard({ d }) {
  return (
    <article className={`duyuru-card ${d.sabit ? "pinned" : ""}`}>
      <div className="duyuru-meta">
        {d.sabit && <span className="duyuru-pin"><Pin size={12} /> Sabit</span>}
        <time dateTime={d.created_at}>{duyuruTarih(d.created_at)}</time>
      </div>
      <h3>{d.baslik}</h3>
      {d.metin && <p>{d.metin}</p>}
    </article>
  );
}

// Ana sayfadaki duyurular (son 3); duyuru yoksa bölüm hiç görünmez
export default async function Announcements() {
  const list = await getDuyurular(3);
  if (!list.length) return null;
  return (
    <section id="duyurular" className="section duyuru-section">
      <div className="wrap">
        <div className="duyuru-head">
          <div className="section-head">
            <span className="eyebrow"><Megaphone size={15} /> Duyurular</span>
            <h2 className="section-title">Salondan <span className="text-gold">haberler</span></h2>
          </div>
          <a href="/duyurular" className="btn btn-ghost">Tüm duyurular <ChevronRight size={16} /></a>
        </div>
        <div className="duyuru-grid">
          {list.map((d) => <DuyuruCard key={d.id} d={d} />)}
        </div>
      </div>
    </section>
  );
}
