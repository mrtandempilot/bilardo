import Navbar from "@/components/Navbar";
import NewsTicker from "@/components/NewsTicker";
import Footer from "@/components/Footer";
import LivePlayer from "@/components/LivePlayer";
import HtmlLang from "@/components/HtmlLang";
import { streams } from "@/lib/streams";
import { site } from "@/lib/data";
import { dict, waLink } from "@/lib/i18n";

const PATHS = { tr: "/canli", en: "/en/live", ru: "/ru/live" };

export default function LivePage({ lang = "tr" }) {
  const t = dict(lang).live;
  const aktif = streams.filter((s) => s.url).length;
  return (
    <div className={`lang-${lang}`}>
      {lang !== "tr" && <HtmlLang lang={lang} />}
      <NewsTicker lang={lang} />
      <Navbar lang={lang} paths={PATHS} />
      <main className="page-top">
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow"><span className="live-dot" /> {t.eyebrow}</span>
              <h2 className="section-title">{t.title[0]}<span className="text-gold">{t.title[1]}</span></h2>
              <p className="section-desc">{aktif > 0 ? t.on(aktif) : t.off}</p>
            </div>
            <div className="live-grid">
              {streams.map((s) => <LivePlayer key={s.masa} s={s} lang={lang} />)}
            </div>
            <p className="fine">{t.foot[0]}<a href={waLink(lang)} target="_blank" rel="noopener noreferrer" className="text-gold">{t.foot[1]}</a>{t.foot[2]}{site.phone}</p>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
