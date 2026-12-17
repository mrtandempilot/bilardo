"use client";
import { useState } from "react";
import { MessageCircle, Clock } from "lucide-react";
import { site, tables } from "@/lib/data";
import { dict, waLink } from "@/lib/i18n";

function TableCard({ t, lang, tx }) {
  const item = tx.items[t.key];
  const [active, setActive] = useState(0);
  const [src, alt] = t.photos[active];
  return (
    <article className="table-card">
      <div className="table-photo">
        <img src={src} alt={alt} loading="lazy" />
        <span className="table-count">{tx.count(t.count)}</span>
      </div>
      <ul className="table-thumbs">
        {t.photos.map(([s, a], i) => (
          <li key={s}>
            <button className={i === active ? "on" : ""} onClick={() => setActive(i)} aria-label={tx.photo(i + 1, a)}>
              <img src={s} alt="" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
      <div className="table-body">
        <h3>{item.name}</h3>
        <p>{item.desc}</p>
        <div className="table-foot">
          <div className="table-price">
            <strong>{site.tableHourly} TL</strong>
            <span>{tx.perHour}</span>
          </div>
          <a className="btn btn-gold" href={waLink(lang, item.short)} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={17} /> {tx.book}
          </a>
        </div>
      </div>
    </article>
  );
}

// Masalar ve masa ücreti
export default function Tables({ lang = "tr" }) {
  const tx = dict(lang).tables;
  return (
    <section id="masalar" className="section section-alt">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">{tx.eyebrow}</span>
          <h2 className="section-title">{tx.title[0]}<span className="text-gold">{tx.title[1]}</span></h2>
          <p className="section-desc">{tx.desc}</p>
        </div>
        <div className="tables-grid">
          {tables.map((t) => <TableCard key={t.key} t={t} lang={lang} tx={tx} />)}
        </div>
        <p className="fine"><Clock size={14} style={{ verticalAlign: "-2px" }} /> {tx.open}</p>
      </div>
    </section>
  );
}
