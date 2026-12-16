import { Trophy, ChevronRight, Play, GraduationCap, Target, Armchair, CirclePlay } from "lucide-react";

const features = [
  { icon: GraduationCap, text: ["Profesyonel", "Eğitmenler"] },
  { icon: Target, text: ["Birebir Özel", "Dersler"] },
  { icon: Trophy, text: ["Turnuva", "Hazırlığı"] },
  { icon: Armchair, text: ["Modern", "Salon"] },
  { icon: CirclePlay, text: ["Video Dersler"] },
];

export default function Hero() {
  return (
    <section className="hero2">
      <div className="hero2-bg" aria-hidden="true" />
      <div className="wrap hero2-inner">
        <p className="hero2-badge"><Trophy size={18} /> Türkiye’nin En İyi Bilardo Akademisi</p>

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
          İlk kez ıstaka tutuşundan şampiyona hazırlığına kadar;<br />
          Fethiye'de dünyanın standartlarında bilardo eğitimi.
        </p>

        <div className="hero2-buttons">
          <a href="/kurslar#online" className="hero2-btn hero2-btn-gold">
            <Play size={18} fill="currentColor" /> Eğitim Videolarını İzle <ChevronRight size={18} />
          </a>
          <a href="/kurslar" className="hero2-btn hero2-btn-outline">
            Kurslarımızı İncele <ChevronRight size={18} />
          </a>
        </div>
      </div>

      <div className="hero2-strip">
        <ul className="wrap hero2-features">
          {features.map(({ icon: Icon, text }) => (
            <li key={text.join(" ")}>
              <Icon size={36} strokeWidth={1.5} />
              <span>{text[0]}{text[1] && <><br />{text[1]}</>}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
