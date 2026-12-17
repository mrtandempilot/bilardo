import Navbar from "@/components/Navbar";
import NewsTicker from "@/components/NewsTicker";
import Footer from "@/components/Footer";
import LivePlayer from "@/components/LivePlayer";
import { streams } from "@/lib/streams";
import { site, masaWhatsApp } from "@/lib/data";

export const metadata = {
  title: "Canlı Yayın – Masalardan Canlı Görüntü",
  description: "Fethiye Bilardo Akademi masalarından canlı yayın: 3 bant ve Amerikan masalarında oynanan maçları canlı izle.",
  alternates: { canonical: "/canli" },
};

export default function CanliPage() {
  const aktif = streams.filter((s) => s.url).length;
  return (
    <>
      <NewsTicker />
      <Navbar />
      <main className="page-top">
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow"><span className="live-dot" /> Canlı yayın</span>
              <h2 className="section-title">Masalardan <span className="text-gold">canlı</span></h2>
              <p className="section-desc">
                {aktif > 0
                  ? `${aktif} masadan canlı yayın açık. Maçları buradan izle, boş masa varsa hemen gel.`
                  : "Masalarımızdan canlı yayın çok yakında burada. Maçları evden izleyebilecek, boş masa var mı görebileceksin."}
              </p>
            </div>
            <div className="live-grid">
              {streams.map((s) => <LivePlayer key={s.masa} s={s} />)}
            </div>
            <p className="fine">Masa ayırtmak için <a href={masaWhatsApp()} target="_blank" rel="noopener noreferrer" className="text-gold">WhatsApp'tan yaz</a> ya da ara: {site.phone}</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
