import Navbar from "@/components/Navbar";
import NewsTicker from "@/components/NewsTicker";
import Subscriptions from "@/components/Subscriptions";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Aylık Bilardo Aboneliği",
  description:
    "Fethiye'de aylık bilardo aboneliği: haftada 1 veya 2 birebir ders, serbest masa hakkı ve online video arşivi. Her ay yenilenir, istediğin ay bırakırsın.",
  alternates: { canonical: "/abonelik" },
};

export default function AbonelikPage() {
  return (
    <>
      <NewsTicker />
      <Navbar />
      <main className="page-top">
        <Subscriptions />
        <BookingForm />
      </main>
      <Footer />
    </>
  );
}
