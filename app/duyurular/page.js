import Navbar from "@/components/Navbar";
import NewsTicker from "@/components/NewsTicker";
import Footer from "@/components/Footer";
import { DuyuruCard } from "@/components/Announcements";
import { getDuyurular } from "@/lib/announcements";

export const revalidate = 60;

export const metadata = {
  title: "Duyurular",
  description: "Fethiye Bilardo Akademi duyuruları: turnuvalar, etkinlikler, çalışma saatleri ve kampanyalar.",
  alternates: { canonical: "/duyurular" },
};

export default async function DuyurularPage() {
  const list = await getDuyurular(100);
  return (
    <>
      <NewsTicker />
      <Navbar />
      <main className="page-top">
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Duyurular</span>
              <h2 className="section-title">Salondan <span className="text-gold">haberler</span></h2>
              <p className="section-desc">Turnuvalar, etkinlikler, kampanyalar ve çalışma saatleriyle ilgili duyurular.</p>
            </div>
            {list.length ? (
              <div className="duyuru-grid">{list.map((d) => <DuyuruCard key={d.id} d={d} />)}</div>
            ) : (
              <p className="fine">Şu an duyuru yok.</p>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
