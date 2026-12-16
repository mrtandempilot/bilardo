import Navbar from "@/components/Navbar";
import NewsTicker from "@/components/NewsTicker";
import Hero from "@/components/Hero";
import Tables from "@/components/Tables";
import Salon from "@/components/Instructor";
import Testimonials from "@/components/Testimonials";
import Location from "@/components/Location";
import Faq from "@/components/Faq";
import LessonsTeaser from "@/components/LessonsTeaser";
import Footer from "@/components/Footer";
import { salonFaqs } from "@/lib/data";
import { structuredData } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <NewsTicker />
      <Navbar />
      <main>
        <Hero />
        <Tables />
        <Salon />
        <Testimonials />
        <Location />
        <Faq items={salonFaqs} />
        <LessonsTeaser />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }} />
    </>
  );
}
