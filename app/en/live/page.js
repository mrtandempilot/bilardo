import LivePage from "@/components/LivePage";
import { languageAlternates } from "@/lib/i18n";

export const metadata = {
  title: "Live Stream – Live from Our Tables",
  description: "Live stream from the tables of Fethiye Billiards Academy: watch three-cushion and American pool matches live.",
  alternates: { canonical: "/en/live", languages: languageAlternates("live") },
};

export default function LiveEn() {
  return <LivePage lang="en" />;
}
