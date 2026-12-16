import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Subscriptions from "@/components/Subscriptions";
import Instructor from "@/components/Instructor";
import LevelQuiz from "@/components/LevelQuiz";
import VideoLessons from "@/components/VideoLessons";
import Drills from "@/components/Drills";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import { structuredData } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Subscriptions />
        <Instructor />
        <LevelQuiz />
        <VideoLessons />
        <Drills />
        <Testimonials />
        <Faq />
        <BookingForm />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }} />
    </>
  );
}
