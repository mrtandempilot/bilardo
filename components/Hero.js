import { site, masaWhatsApp } from "@/lib/data";
import { ChevronRight, Coins, Clock, Trophy } from "lucide-react";

function TableIcon() {
  return (
    <svg width="50" height="40" viewBox="0 0 50 40" fill="none" aria-hidden="true">
      <path d="M4 9h42l-3 9H7L4 9Z" fill="#E8B923" />
      <path d="M7 18h36v3H7z" fill="#B8901A" />
      <path d="M10 21v13M40 21v13M14 21v9M36 21v9" stroke="#E8B923" strokeWidth="3" strokeLinecap="round" />
      <circle cx="25" cy="13" r="1.6" fill="#05080A" /><circle cx="18" cy="13" r="1.2" fill="#05080A" /><circle cx="32" cy="13" r="1.2" fill="#05080A" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
      <path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1.1 1-1.1 2.5s1.1 2.9 1.3 3.1c.2.2 2.2 3.4 5.4 4.7 2 .9 2.8.9 3.8.8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5 0-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

const features = [
  { icon: <Coins size={46} strokeWidth={1.8} />, text: [`${site.tableHourly} TL`, "/ Saat"] },
  { icon: <Clock size={46} strokeWidth={2.2} />, text: [`${site.opens} – ${site.closes}`, "Arası"] },
  { icon: <TableIcon />, text: ["4 Amerikan", "Bilardo Masası"] },
  { icon: <TableIcon />, text: ["4 Üç Bant", "Turnuva Masası"] },
  { icon: <Trophy size={46} strokeWidth={1.8} />, text: ["Profesyonel", "Ortam"] },
];

export default function Hero() {
  return (
    <section className="hero3">
      <div className="hero3-bg" aria-hidden="true" />
      <div className="wrap hero3-inner">
        <p className="hero3-script">Bilardo Keyfinin Adresi</p>

        <h1 className="hero3-title">
          <span className="sr-only">Fethiye Bilardo Salonu – </span>
          <span className="l1">Masan Seni</span>
          <span className="l2">Bekliyor,</span>
          <span className="l3">Hemen Yerini Ayırt!</span>
        </h1>
        <svg className="hero3-swoosh" viewBox="0 0 760 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M4 36 C 220 6, 520 2, 756 22 C 520 12, 230 16, 4 36 Z" fill="#F2B90F" />
        </svg>

        <p className="hero3-desc">
          Arkadaşlarını topla, sana en uygun masayı seç<br />
          ve bilardo keyfine hemen başla!
        </p>

        <div className="hero3-buttons">
          <a href={masaWhatsApp()} target="_blank" rel="noopener noreferrer" className="hero3-btn hero3-btn-gold">
            <WhatsAppIcon /> WhatsApp’tan Rezervasyon <ChevronRight size={20} strokeWidth={3} />
          </a>
          <a href="#masalar" className="hero3-btn hero3-btn-outline">
            Masaları İncele <ChevronRight size={20} strokeWidth={3} />
          </a>
        </div>
      </div>

      <ul className="wrap hero3-features">
        {features.map((f) => (
          <li key={f.text.join(" ")}>
            <span className="hero3-ficon">{f.icon}</span>
            <span><strong>{f.text[0]}</strong><br />{f.text[1]}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
