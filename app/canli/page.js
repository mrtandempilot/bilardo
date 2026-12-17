import LivePage from "@/components/LivePage";
import { languageAlternates } from "@/lib/i18n";

export const metadata = {
  title: "Canlı Yayın – Masalardan Canlı Görüntü",
  description: "Fethiye Bilardo Akademi masalarından canlı yayın: 3 bant ve Amerikan masalarında oynanan maçları canlı izle.",
  alternates: { canonical: "/canli", languages: languageAlternates("live") },
};

export default function CanliPage() {
  return <LivePage lang="tr" />;
}
