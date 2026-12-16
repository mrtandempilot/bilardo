import Navbar from "@/components/Navbar";
import NewsTicker from "@/components/NewsTicker";
import Courses from "@/components/Courses";
import VideoLessons from "@/components/VideoLessons";
import LevelQuiz from "@/components/LevelQuiz";
import Faq from "@/components/Faq";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import { faqs } from "@/lib/data";

export const metadata = {
  title: "Bilardo Dersleri ve Kursları – Amerikan Pool ve 3 Bant",
  description:
    "Fethiye'de seviyene göre planlanmış birebir bilardo dersleri: Amerikan pool (8 & 9 top) ve 3 bant karambol için başlangıç, orta ve ileri seviye paketler, video dersler ve seviye testi.",
  alternates: { canonical: "/kurslar" },
};

export default function KurslarPage() {
  return (
    <>
      <NewsTicker />
      <Navbar />
      <main className="page-top">
        <Courses />
        <VideoLessons />
        <LevelQuiz />
        <Faq items={faqs} title="Dersler hakkında" accent="sorular" />
        <BookingForm />
      </main>
      <Footer />
    </>
  );
}
