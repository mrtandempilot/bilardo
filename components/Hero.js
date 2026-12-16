import { site, masaWhatsApp } from "@/lib/data";
import { Trophy, ChevronRight, MessageCircle, Target, Banknote, Clock, Coffee, Star } from "lucide-react";

const features = [
  { icon: Target, text: ["8 Turnuva", "Masası"] },
  { icon: Banknote, text: ["Masa Saati", `${site.tableHourly} TL`] },
  { icon: Clock, text: ["Her Gün", `${site.opens} – ${site.closes}`] },
  { icon: Coffee, text: ["Çay, Kahve", "& Tost"] },
  { icon: Star, text: ["Google'da", "4,9 ★"] },
];

export default function Hero() {
  return (
    <section className="hero2">
      <div className="hero2-bg" aria-hidden="true" />
      <div className="wrap hero2-inner">
        <p className="hero2-badge"><Trophy size={18} /> Fethiye'nin Bilardo Salonu</p>

        <h1 className="hero2-title">
          <span className="sr-only">Fethiye Bilardo Salonu – </span>
          Masa Hazır,<br />
          <span className="hero2-gold">Istakan Seni</span><br />
          Bekliyor.
          <svg className="hero2-swoosh" viewBox="0 0 200 14" aria-hidden="true" preserveAspectRatio="none">
            <path d="M2 11 C 60 3, 140 2, 198 4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </h1>

        <p className="hero2-desc">
          Taşyaka'da 4 Amerikan ve 4 adet 3 bant turnuva masası;<br />
          masa saati {site.tableHourly} TL, her gün {site.opens} – {site.closes} açığız.
        </p>

        <div className="hero2-buttons">
          <a href={masaWhatsApp()} target="_blank" rel="noopener noreferrer" className="hero2-btn hero2-btn-gold">
            <MessageCircle size={20} /> WhatsApp'tan Masa Ayırt <ChevronRight size={18} />
          </a>
          <a href="#masalar" className="hero2-btn hero2-btn-outline">
            Masaları İncele <ChevronRight size={18} />
          </a>
        </div>
      </div>

      <div className="hero2-strip">
        <ul className="wrap hero2-features">
          {features.map(({ icon: Icon, text }) => (
            <li key={text.join(" ")}>
              <Icon size={36} strokeWidth={1.5} />
              <span>{text[0]}<br />{text[1]}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
