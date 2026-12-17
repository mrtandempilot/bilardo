import Navbar from "@/components/Navbar";
import NewsTicker from "@/components/NewsTicker";
import Hero from "@/components/Hero";
import Announcements from "@/components/Announcements";
import Tables from "@/components/Tables";
import Salon from "@/components/Instructor";
import Testimonials from "@/components/Testimonials";
import Location from "@/components/Location";
import Faq from "@/components/Faq";
import LessonsTeaser from "@/components/LessonsTeaser";
import Footer from "@/components/Footer";
import HtmlLang from "@/components/HtmlLang";
import { dict } from "@/lib/i18n";
import { structuredData } from "@/lib/seo";

// Ana sayfa: üç dilde aynı yapı (duyurular yalnızca Türkçe)
export default function HomePage({ lang = "tr" }) {
  return (
    <div className={`lang-${lang}`}>
      {lang !== "tr" && <HtmlLang lang={lang} />}
      <NewsTicker lang={lang} />
      <Navbar lang={lang} />
      <main>
        <Hero lang={lang} />
        <Salon lang={lang} />
        <Tables lang={lang} />
        <Testimonials lang={lang} />
        <Location lang={lang} />
        <Faq items={dict(lang).faqs} lang={lang} />
        <LessonsTeaser lang={lang} />
        {lang === "tr" && <Announcements />}
      </main>
      <Footer lang={lang} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }} />
    </div>
  );
}
