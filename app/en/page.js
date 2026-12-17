import HomePage from "@/components/HomePage";
import { languageAlternates } from "@/lib/i18n";

export const revalidate = 3600;

const title = "Billiards Hall in Fethiye – 8 Tables, 300 TL per Hour | Fethiye Billiards Academy";
const description =
  "Billiards hall in Taşyaka, Fethiye: 4 American pool and 4 three-cushion tournament tables. 300 TL per table per hour, open every day 10:00–00:00. Rated 4.9 on Google. Book a table on WhatsApp.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/en", languages: languageAlternates() },
  openGraph: { type: "website", locale: "en_GB", url: "/en", siteName: "Fethiye Bilardo Akademi", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function HomeEn() {
  return <HomePage lang="en" />;
}
