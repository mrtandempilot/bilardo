"use client";
import { Check, Star } from "lucide-react";
import { subscriptions, tl, subPrice, HOURLY, subLabel } from "@/lib/data";
import { pickPackage } from "@/lib/pick";

export default function Subscriptions() {
  return (
    <section id="abonelik" className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Aylık abonelik</span>
            <h2 className="section-title">Kursu bitirdin, <span className="text-gold">oynamaya devam</span></h2>
            <p className="section-desc">Her ay ders hakkın yenilenir, istediğin branşta kullanırsın. Online video arşivi dahil. İstediğin ay bırakırsın.</p>
          </div>

          <div className="sub-grid">
            {subscriptions.map((s) => (
              <div key={s.key} className={`sub-card ${s.popular ? "popular" : ""}`}>
                {s.popular && <span className="popular-tag"><Star size={13} fill="currentColor" /> {s.badge}</span>}
                {!s.popular && <span className="course-step">{s.badge}</span>}
                <h3>{s.name}</h3>
                <p className="sub-note">{s.note}</p>
                <div className="price-row big">
                  <s>{tl(s.lessons * HOURLY)}</s>
                  <strong>{tl(subPrice(s))}</strong>
                  <span>/ ay</span>
                </div>
                <ul className="check-list">
                  {s.features.map((f) => (
                    <li key={f}><Check size={16} /> <span>{f}</span></li>
                  ))}
                </ul>
                <button className={`btn btn-block ${s.popular ? "btn-gold" : "btn-ghost"}`} onClick={() => pickPackage(subLabel(s))}>
                  Aboneliği başlat
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
