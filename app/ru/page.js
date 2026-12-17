import HomePage from "@/components/HomePage";
import { languageAlternates } from "@/lib/i18n";

export const revalidate = 3600;

const title = "Бильярд в Фетхие – 8 столов, 300 TL в час | Fethiye Bilardo Akademi";
const description =
  "Бильярдный клуб в Ташьяке, Фетхие: 4 стола для американского пула и 4 турнирных стола для трёх бортов. 300 TL за стол в час, открыто каждый день 10:00–00:00. Оценка 4,9 в Google. Бронь в WhatsApp.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/ru", languages: languageAlternates() },
  openGraph: { type: "website", locale: "ru_RU", url: "/ru", siteName: "Fethiye Bilardo Akademi", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function HomeRu() {
  return <HomePage lang="ru" />;
}
