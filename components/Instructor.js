import { MapPin, Clock, Video, MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/data";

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
          <span className="eyebrow">Salon</span>
          <h2 className="section-title">Fethiye'nin <span className="text-gold">bilardo akademisi</span></h2>
          <p className="instructor-bio">{site.salonIntro}</p>

          <ul className="feature-list">
            <li>
              <span className="feature-icon"><Video size={20} /></span>
              <div>
                <strong>Video ile vuruş analizi</strong>
                <span>Duruşun ve ıstaka hattın kayda alınır, hatayı kendi gözünle görürsün.</span>
              </div>
            </li>
            <li>
              <span className="feature-icon"><Clock size={20} /></span>
              <div>
                <strong>Esnek randevu</strong>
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
              href={`https://wa.me/${site.whatsapp}?text=Merhaba%2C%20bilardo%20dersleri%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              <MessageCircle size={18} /> WhatsApp ile Yazın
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
