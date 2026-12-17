import LivePage from "@/components/LivePage";
import { languageAlternates } from "@/lib/i18n";

export const metadata = {
  title: "Прямая трансляция с бильярдных столов",
  description: "Прямая трансляция со столов Fethiye Bilardo Akademi: смотрите матчи по карамболю в три борта и американскому пулу онлайн.",
  alternates: { canonical: "/ru/live", languages: languageAlternates("live") },
};

export default function LiveRu() {
  return <LivePage lang="ru" />;
}
