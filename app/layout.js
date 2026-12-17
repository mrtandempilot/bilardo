import { Archivo, Poppins, Great_Vibes, Montserrat, Marck_Script } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/data";
import AuthProvider from "@/components/AuthProvider";
import { languageAlternates } from "@/lib/i18n";

const archivo = Archivo({ subsets: ["latin", "latin-ext"], axes: ["wdth"], display: "swap" });
// Rusça sayfalar için (Archivo/Poppins Kiril harf içermiyor); yalnızca /ru sayfalarında kullanılır
const cyr = Montserrat({ subsets: ["latin", "latin-ext", "cyrillic"], weight: ["400", "500", "600", "700", "800", "900"], style: ["normal", "italic"], display: "swap", variable: "--font-cyr", preload: false });
const scriptCyr = Marck_Script({ subsets: ["cyrillic", "latin"], weight: "400", display: "swap", variable: "--font-script-cyr", preload: false });
const poppins = Poppins({ subsets: ["latin", "latin-ext"], weight: ["500", "600", "700", "800", "900"], style: ["normal", "italic"], display: "swap", variable: "--font-poppins" });
const script = Great_Vibes({ subsets: ["latin", "latin-ext"], weight: "400", display: "swap", variable: "--font-script" });

const title = "Fethiye Bilardo Salonu – 8 Masa, Saati 300 TL | Fethiye Bilardo Akademisi";
const description =
  "Fethiye Taşyaka'da bilardo salonu: 4 Amerikan pool ve 4 adet 3 bant turnuva masası. Masa saati 300 TL, her gün 10:00–00:00 açık. Google'da 4,9 puan. WhatsApp'tan masa ayırt.";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  alternates: { canonical: "/", languages: languageAlternates() },
  applicationName: site.name,
  category: "sports",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/",
    siteName: site.name,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // Google Search Console doğrulama kodu: Vercel'e GOOGLE_SITE_VERIFICATION olarak ekle
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  other: { "geo.region": "TR-48", "geo.placename": "Fethiye" },
};

export const viewport = { themeColor: "#08110D" };

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={`${archivo.className} ${poppins.variable} ${script.variable} ${cyr.variable} ${scriptCyr.variable}`}>
      <body><AuthProvider>{children}</AuthProvider></body>
    </html>
  );
}
