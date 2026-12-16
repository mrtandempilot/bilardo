import { MapPin, Clock, Coffee, Users, MessageCircle, Phone } from "lucide-react";
import { site, masaWhatsApp } from "@/lib/data";

export default function Salon() {
  return (
    <section id="salon" className="section">
      <div className="wrap instructor-grid">
        <div>
          <div className="instructor-media">
          <img
            src="/img/salon-genel.jpg"
            alt="Fethiye Bilardo Akademi salonu – Amerikan pool ve 3 bant masaları"
            className="instructor-img"
            loading="lazy"
          />
          <div className="instructor-action-badge">
            <img
              src="/img/salon-masa.jpg"
              alt="Fethiye Bilardo Akademi – Zeri Tournament 3 bant masası"
              className="instructor-img-sm"
              loading="lazy"
            />
            <span className="action-tag">🎱 Turnuva masaları</span>
          </div>
          </div>
          <ul className="salon-strip">
            <li><img src="/img/salon-giris.jpg" alt="Fethiye Bilardo Akademi girişi, Taşyaka" loading="lazy" /></li>
            <li><img src="/img/salon-kupalar.jpg" alt="Salondaki kupa ve ödül köşesi" loading="lazy" /></li>
            <li><img src="/img/salon-masalar.jpg" alt="Salondaki bilardo masaları" loading="lazy" /></li>
          </ul>
        </div>

        <div>
          <span className="eyebrow">Fethiye Bilardo Akademisi</span>
          <h2 className="section-title">Bilardo tutkunları için <span className="text-gold">doğru adres</span></h2>
          <p className="instructor-bio">{site.salonIntro}</p>

          <ul className="feature-list">
            <li>
              <span className="feature-icon"><Coffee size={20} /></span>
              <div>
                <strong>Çay, kahve ve atıştırmalık</strong>
                <span>Soğuk ve sıcak içecekler, tost. Oyun aralarında bekleme alanında dinlen.</span>
              </div>
            </li>
            <li>
              <span className="feature-icon"><Users size={20} /></span>
              <div>
                <strong>Aileyle, arkadaşlarla</strong>
                <span>Masalar arası geniş, ortam sakin; eşinle, çocuklarınla rahatça gelebilirsin.</span>
              </div>
            </li>
            <li>
              <span className="feature-icon"><Clock size={20} /></span>
              <div>
                <strong>Her gün açık</strong>
                <span>{site.workingHours}</span>
              </div>
            </li>
            <li>
              <span className="feature-icon"><MapPin size={20} /></span>
              <div>
                <strong>Salon</strong>
                <span>{site.address}</span>
              </div>
            </li>
          </ul>

          <div className="coach-cta-row">
            <a
              href={masaWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              <MessageCircle size={18} /> Masa Ayırt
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
