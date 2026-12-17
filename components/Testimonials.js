import { Star, Quote, ExternalLink } from "lucide-react";
import { googleReviews, googleRating } from "@/lib/data";
import { dict, locale } from "@/lib/i18n";

function GoogleG() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/>
    </svg>
  );
}

const initials = (n) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toLocaleUpperCase("tr");

// Google Haritalar'daki gerçek yorumlar (lib/data.js → googleReviews)
export default function Testimonials({ lang = "tr" }) {
  if (!googleReviews.length) return null;
  const t = dict(lang).reviews;
  const { score, count, url } = googleRating;
  const puan = score.toLocaleString(locale(lang));

  return (
    <section id="yorumlar" className="section">
      <div className="wrap">
        <div className="testi-head">
          <div className="section-head">
            <span className="eyebrow">{t.eyebrow}</span>
            <h2 className="section-title">{t.title[0]}<span className="text-gold">{t.title[1]}</span></h2>
          </div>
          <a className="g-badge" href={url} target="_blank" rel="noopener noreferrer" aria-label={t.badge(puan, count)}>
            <GoogleG />
            <span className="g-score">{puan}</span>
            <span className="g-meta">
              <span className="g-stars" aria-hidden="true">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</span>
              <span>{t.count(count)}</span>
            </span>
          </a>
        </div>

        <ul className="testi-grid">
          {googleReviews.map((r, idx) => (
            <li key={r.name} className="testi-card">
              <Quote size={26} className="testi-quote" />
              <div className="stars" aria-label={t.stars(r.stars)}>
                {Array.from({ length: r.stars }).map((_, i) => <Star key={i} size={15} fill="currentColor" />)}
              </div>
              <p lang={t.texts ? lang : "tr"}>{t.texts?.[idx] || r.text}</p>
              <div className="testi-person">
                <span className="avatar">{initials(r.name)}</span>
                <div><strong>{r.name}</strong><span>{t.translated || t.label}</span></div>
                <span className="testi-g"><GoogleG /></span>
              </div>
            </li>
          ))}
        </ul>

        <div className="testi-foot">
          <a className="btn btn-ghost" href={url} target="_blank" rel="noopener noreferrer">
            {t.all} <ExternalLink size={16} />
          </a>
          <p className="fine">{t.source(t.asOf)}</p>
        </div>
      </div>
    </section>
  );
}
