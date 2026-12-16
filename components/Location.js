import { MapPin, Clock, Phone, MessageCircle, Navigation } from "lucide-react";
import { site, masaWhatsApp } from "@/lib/data";

const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent("Fethiye Bilardo Akademi, " + site.address)}&output=embed`;

// Konum, harita ve iletişim
export default function Location() {
  return (
    <section id="konum" className="section">
      <div className="wrap location-grid">
        <div>
          <span className="eyebrow">Konum</span>
          <h2 className="section-title">Taşyaka'da bizi <span className="text-gold">kolay bulursun</span></h2>
          <ul className="contact-list">
            <li><MapPin size={18} /><a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">{site.address}</a></li>
            <li><Clock size={18} /><span>{site.workingHours}</span></li>
            <li><Phone size={18} /><a href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`}>{site.phone}</a></li>
          </ul>
          <div className="coach-cta-row">
            <a className="btn btn-gold" href={masaWhatsApp()} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Masa Ayırt</a>
            <a className="btn btn-ghost" href={site.mapsUrl} target="_blank" rel="noopener noreferrer"><Navigation size={18} /> Yol Tarifi</a>
          </div>
        </div>
        <div className="map-frame">
          <iframe
            src={mapEmbed}
            title="Fethiye Bilardo Akademi harita konumu"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
