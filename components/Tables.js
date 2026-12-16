"use client";
import { useState } from "react";
import { MessageCircle, Clock } from "lucide-react";
import { site, tables, masaWhatsApp } from "@/lib/data";

function TableCard({ t }) {
  const [active, setActive] = useState(0);
  const [src, alt] = t.photos[active];
  return (
    <article className="table-card">
      <div className="table-photo">
        <img src={src} alt={alt} loading="lazy" />
        <span className="table-count">{t.count} masa</span>
      </div>
      <ul className="table-thumbs">
        {t.photos.map(([s, a], i) => (
          <li key={s}>
            <button className={i === active ? "on" : ""} onClick={() => setActive(i)} aria-label={`Fotoğraf ${i + 1}: ${a}`}>
              <img src={s} alt="" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
      <div className="table-body">
        <h3>{t.name}</h3>
        <p>{t.desc}</p>
        <div className="table-foot">
          <div className="table-price">
            <strong>{site.tableHourly} TL</strong>
            <span>/ saat</span>
          </div>
          <a className="btn btn-gold" href={masaWhatsApp(t.short)} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={17} /> Masa Ayırt
          </a>
        </div>
      </div>
    </article>
  );
}

// Masalar ve masa ücreti
export default function Tables() {
  return (
    <section id="masalar" className="section section-alt">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Masalar & fiyat</span>
          <h2 className="section-title">8 turnuva maç masası, <span className="text-gold">saati {site.tableHourly} TL</span></h2>
          <p className="section-desc">4 Amerikan ve 4 profesyonel 3 bant turnuva maç masası. İkisinde de aynı fiyat; gel boş masaya geç ya da WhatsApp'tan önceden masanı ayırt.</p>
        </div>
        <div className="tables-grid">
          {tables.map((t) => <TableCard key={t.key} t={t} />)}
        </div>
        <p className="fine"><Clock size={14} style={{ verticalAlign: "-2px" }} /> Her gün {site.opens} – {site.closes} açığız.</p>
      </div>
    </section>
  );
}
