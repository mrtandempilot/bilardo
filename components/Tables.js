import { MessageCircle, Clock } from "lucide-react";
import { site, tables, masaWhatsApp } from "@/lib/data";

// Masalar ve masa ücreti
export default function Tables() {
  return (
    <section id="masalar" className="section section-alt">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Masalar & fiyat</span>
          <h2 className="section-title">8 masa, <span className="text-gold">saati {site.tableHourly} TL</span></h2>
          <p className="section-desc">Amerikan pool da 3 bant da aynı fiyat. Gel boş masaya geç ya da WhatsApp'tan önceden masanı ayırt.</p>
        </div>

        <div className="tables-grid">
          {tables.map((t) => (
            <article key={t.key} className="table-card">
              <div className="table-photo">
                <img src={t.img} alt={t.alt} loading="lazy" />
                <span className="table-count">{t.count} masa</span>
              </div>
              <div className="table-body">
                <h3>{t.name}</h3>
                <p>{t.desc}</p>
                <div className="table-foot">
                  <div className="table-price">
                    <strong>{site.tableHourly} TL</strong>
                    <span>/ saat</span>
                  </div>
                  <a className="btn btn-gold" href={masaWhatsApp(t.name)} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={17} /> Masa Ayırt
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="fine"><Clock size={14} style={{ verticalAlign: "-2px" }} /> Her gün {site.opens} – {site.closes} açığız.</p>
      </div>
    </section>
  );
}
