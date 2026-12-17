import { MapPin, Clock, Phone, MessageCircle, Navigation } from "lucide-react";
import { site } from "@/lib/data";
import { dict, waLink } from "@/lib/i18n";

const mapEmbed = (hl) => `https://www.google.com/maps?q=${encodeURIComponent("Fethiye Bilardo Akademi, " + site.address)}&hl=${hl}&output=embed`;

// Konum, harita ve iletişim
export default function Location({ lang = "tr" }) {
  const t = dict(lang).location;
  return (
    <section id="konum" className="section">
      <div className="wrap location-grid">
        <div>
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="section-title">{t.title[0]}<span className="text-gold">{t.title[1]}</span></h2>
          <ul className="contact-list">
            <li><MapPin size={18} /><a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">{t.address}</a></li>
            <li><Clock size={18} /><span>{t.hours}</span></li>
            <li><Phone size={18} /><a href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`}>{site.phone}</a></li>
          </ul>
          <div className="coach-cta-row">
            <a className="btn btn-gold" href={waLink(lang)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> {t.book}</a>
            <a className="btn btn-ghost" href={site.mapsUrl} target="_blank" rel="noopener noreferrer"><Navigation size={18} /> {t.directions}</a>
          </div>
        </div>
        <div className="map-frame">
          <iframe
            src={mapEmbed(t.hl)}
            title={t.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
