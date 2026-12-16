"use client";
import { useState } from "react";
import { Check, Clock, Star } from "lucide-react";
import { branches, subscriptions, tl, packagePrice, subPrice, HOURLY, levelLabel, subLabel } from "@/lib/data";
import { pickPackage } from "@/lib/pick";

export default function Courses() {
  const [branch, setBranch] = useState("amerikan");
  const b = branches[branch];

  return (
      <section id="kurslar" className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Kurslar & Branşlar</span>
            <h2 className="section-title">Seviyene göre <span className="text-gold">saat saat</span> planlanmış kurslar</h2>
            <p className="section-desc">{b.intro}</p>
          </div>

          <div className="seg" role="tablist" aria-label="Branş seç">
            {Object.entries(branches).map(([k, v]) => (
              <button key={k} role="tab" aria-selected={branch === k} className={branch === k ? "active" : ""} onClick={() => setBranch(k)}>
                <strong>{v.label}</strong>
                <span>{v.shortDesc}</span>
              </button>
            ))}
          </div>

          <ol className="course-grid">
            {b.levels.map((l, i) => (
              <li key={l.key} className="course-card">
                <div className="course-top">
                  <span className="course-step">{i + 1}. seviye · {l.badge}</span>
                  <h3>{l.name}</h3>
                  <p className="course-hours"><Clock size={15} /> {l.hours} saat birebir</p>
                  <p className="course-desc">{l.description}</p>
                </div>
                <ul className="check-list">
                  {l.topics.map((t) => (
                    <li key={t}><Check size={16} /> <span>{t}</span></li>
                  ))}
                </ul>
                <div className="course-foot">
                  <div className="price-row">
                    <s>{tl(l.hours * HOURLY)}</s>
                    <strong>{tl(packagePrice(l))}</strong>
                    <span className="save">%{Math.round(l.discount * 100)} paket indirimi</span>
                  </div>
                  <button className="btn btn-gold btn-block" onClick={() => pickPackage(levelLabel(b, l))}>Bu kursa yazıl</button>
                </div>
              </li>
            ))}
          </ol>
          <p className="fine">Tek ders {tl(HOURLY)}. Ödeme ilk derste ya da online alınır.</p>
        </div>
      </section>
  );
}
