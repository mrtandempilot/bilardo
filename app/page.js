import Navbar from "@/components/Navbar";
import NewsTicker from "@/components/NewsTicker";
import Hero from "@/components/Hero";
import Instructor from "@/components/Instructor";
import LevelQuiz from "@/components/LevelQuiz";
import VideoLessons from "@/components/VideoLessons";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import { structuredData } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <NewsTicker />
      <Navbar />
      <main>
        <Hero />
        <Instructor />
        <VideoLessons />
        <Testimonials />
        <Faq />
        <BookingForm />
        <LevelQuiz />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }} />
    </>
  );
}
