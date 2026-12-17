import { MapPin, Clock, Coffee, Users, MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/data";
import { dict, waLink } from "@/lib/i18n";

const FICONS = [Coffee, Users, Clock, MapPin];

export default function Salon({ lang = "tr" }) {
  const t = dict(lang).salon;
  return (
    <section id="salon" className="section">
      <div className="wrap instructor-grid">
        <div>
          <div className="instructor-media">
          <img
            src="/img/salon-genel.jpg"
            alt={t.alts[0]}
            className="instructor-img"
            loading="lazy"
          />
          <div className="instructor-action-badge">
            <img
              src="/img/salon-masa.jpg"
              alt={t.alts[1]}
              className="instructor-img-sm"
              loading="lazy"
            />
            <span className="action-tag">{t.tag}</span>
          </div>
          </div>
          <ul className="salon-strip">
            <li><img src="/img/salon-giris.jpg" alt={t.alts[2]} loading="lazy" /></li>
            <li><img src="/img/salon-kupalar.jpg" alt={t.alts[3]} loading="lazy" /></li>
            <li><img src="/img/salon-masalar.jpg" alt={t.alts[4]} loading="lazy" /></li>
          </ul>
        </div>

        <div>
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="section-title">{t.title[0]}<span className="text-gold">{t.title[1]}</span></h2>
          <p className="instructor-bio">{t.intro}</p>

          <ul className="feature-list">
            {t.features.map(([title, text], i) => {
              const Icon = FICONS[i];
              return (
                <li key={title}>
                  <span className="feature-icon"><Icon size={20} /></span>
                  <div>
                    <strong>{title}</strong>
                    <span>{text}</span>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="coach-cta-row">
            <a
              href={waLink(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              <MessageCircle size={18} /> {t.book}
            </a>
            <a
              href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`}
              className="btn btn-ghost"
            >
              <Phone size={18} /> {site.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
