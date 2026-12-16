import Navbar from "@/components/Navbar";
import NewsTicker from "@/components/NewsTicker";
import Courses from "@/components/Courses";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Bilardo Kursları – Amerikan Pool ve 3 Bant",
  description:
    "Fethiye'de seviyene göre planlanmış birebir bilardo kursları: Amerikan pool (8 & 9 top) ve 3 bant karambol için başlangıç, orta ve ileri seviye paketler, saat ve fiyatlarıyla.",
  alternates: { canonical: "/kurslar" },
};

export default function KurslarPage() {
  return (
    <>
      <NewsTicker />
      <Navbar />
      <main className="page-top">
        <Courses />
        <BookingForm />
      </main>
      <Footer />
    </>
  );
}
