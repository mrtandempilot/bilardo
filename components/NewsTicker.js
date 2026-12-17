import { Newspaper } from "lucide-react";
import { getCaromNews } from "@/lib/news";
import DuyuruBar from "./DuyuruBar";
import { dict, locale } from "@/lib/i18n";

const kisaTarih = (iso, lang = "tr") =>
  iso ? new Date(iso).toLocaleDateString(locale(lang), { day: "numeric", month: "short", timeZone: "Europe/Istanbul" }) : "";

// Sayfanın en üstü: sabit duyuru şeridi + kayan 3 bant haber şeridi
// Duyurular Türkçe yazıldığı için şerit yalnızca Türkçe sayfalarda; EN/RU'da yalnızca UMB (İngilizce) haberleri
export default function NewsTicker({ lang = "tr" }) {
  return (
    <>
      {lang === "tr" && <DuyuruBar />}
      <Ticker lang={lang} />
    </>
  );
}

async function Ticker({ lang }) {
  const t = dict(lang).ticker;
  const all = await getCaromNews();
  const news = lang === "tr" ? all : all.filter((n) => n.umb);
  if (news.length < 3) return null;

  const row = (dup) =>
    news.map((n, i) => (
      <li key={`${dup}-${i}`} aria-hidden={dup ? "true" : undefined}>
        <a href={n.link} target="_blank" rel="noopener noreferrer nofollow" tabIndex={dup ? -1 : undefined}>
          {n.umb ? <span className="nt-umb">UMB</span> : null}
          {n.when && lang === "tr" ? <span className="nt-when">{n.when}</span> : n.date && <time dateTime={n.date}>{kisaTarih(n.date, lang)}</time>}
          <span className="nt-title">{n.title}</span>
          {n.source && !n.umb && <span className="nt-src">{n.source}</span>}
        </a>
      </li>
    ));

  return (
    <div className="news-ticker" role="region" aria-label={t.aria}>
      <span className="nt-label"><Newspaper size={14} /> {t.label}</span>
      <div className="nt-viewport">
        <ul className="nt-track" style={{ "--nt-dur": `${Math.max(40, news.length * 9)}s` }}>
          {row(false)}
          {row(true)}
        </ul>
      </div>
    </div>
  );
}
