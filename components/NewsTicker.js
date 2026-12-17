import { Newspaper } from "lucide-react";
import { getCaromNews } from "@/lib/news";
import DuyuruBar from "./DuyuruBar";

const kisaTarih = (iso) =>
  iso ? new Date(iso).toLocaleDateString("tr-TR", { day: "numeric", month: "short", timeZone: "Europe/Istanbul" }) : "";

// Sayfanın en üstü: sabit duyuru şeridi + kayan 3 bant haber şeridi
export default function NewsTicker() {
  return (
    <>
      <DuyuruBar />
      <Ticker />
    </>
  );
}

async function Ticker() {
  const news = await getCaromNews();
  if (news.length < 3) return null;

  const row = (dup) =>
    news.map((n, i) => (
      <li key={`${dup}-${i}`} aria-hidden={dup ? "true" : undefined}>
        <a href={n.link} target="_blank" rel="noopener noreferrer nofollow" tabIndex={dup ? -1 : undefined}>
          {n.umb ? <span className="nt-umb">UMB</span> : null}
          {n.when ? <span className="nt-when">{n.when}</span> : n.date && <time dateTime={n.date}>{kisaTarih(n.date)}</time>}
          <span className="nt-title">{n.title}</span>
          {n.source && !n.umb && <span className="nt-src">{n.source}</span>}
        </a>
      </li>
    ));

  return (
    <div className="news-ticker" role="region" aria-label="3 bant bilardo haberleri">
      <span className="nt-label"><Newspaper size={14} /> 3 Bant Haberleri</span>
      <div className="nt-viewport">
        <ul className="nt-track" style={{ "--nt-dur": `${Math.max(40, news.length * 9)}s` }}>
          {row(false)}
          {row(true)}
        </ul>
      </div>
    </div>
  );
}
