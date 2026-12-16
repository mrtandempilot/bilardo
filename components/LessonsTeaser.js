import { GraduationCap, ChevronRight } from "lucide-react";

// Dersler ikinci planda: ana sayfada sadece küçük bir kutu
export default function LessonsTeaser() {
  return (
    <section className="lessons-teaser">
      <div className="wrap">
        <div className="lt-box">
          <span className="lt-icon"><GraduationCap size={24} /></span>
          <div className="lt-text">
            <strong>Ders de veriyoruz</strong>
            <span>Amerikan pool ve 3 bant için başlangıçtan ileri seviyeye birebir dersler ve aylık abonelik.</span>
          </div>
          <div className="lt-actions">
            <a href="/kurslar" className="btn btn-ghost">Dersler <ChevronRight size={16} /></a>
            <a href="/abonelik" className="btn btn-ghost">Abonelik <ChevronRight size={16} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
