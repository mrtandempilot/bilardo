import { GraduationCap, ChevronRight, MessageCircle } from "lucide-react";
import { dict } from "@/lib/i18n";
import { site } from "@/lib/data";

// Dersler ikinci planda: ana sayfada sadece küçük bir kutu
export default function LessonsTeaser({ lang = "tr" }) {
  const t = dict(lang).lessons;
  return (
    <section className="lessons-teaser">
      <div className="wrap">
        <div className="lt-box">
          <span className="lt-icon"><GraduationCap size={24} /></span>
          <div className="lt-text">
            <strong>{t.title}</strong>
            <span>{t.text}</span>
          </div>
          <div className="lt-actions">
            {t.links
              ? t.links.map(([href, label]) => <a key={href} href={href} className="btn btn-ghost">{label} <ChevronRight size={16} /></a>)
              : <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><MessageCircle size={16} /> {t.wa}</a>}
          </div>
        </div>
      </div>
    </section>
  );
}
