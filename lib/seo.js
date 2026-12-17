import { site, branches, subscriptions, faqs, HOURLY, packagePrice, subPrice } from "@/lib/data";

// Google için yapılandırılmış veri (JSON-LD). Adres/konum değişirse lib/data.js'i güncellemek yeterli.
export function structuredData() {
  const url = site.url;
  const org = `${url}/#akademi`;

  const business = {
    "@type": ["SportsActivityLocation", "EntertainmentBusiness", "LocalBusiness"],
    "@id": org,
    name: site.name,
    alternateName: ["Fethiye Bilardo Akademi", "Fethiye Bilardo", "Fethiye Bilardo Salonu"],
    description: "Fethiye Taşyaka'da bilardo salonu: 4 Amerikan pool ve 4 adet 3 bant (karambol) turnuva masası, masa saati 300 TL. Çay, kahve ve atıştırmalık; birebir bilardo dersleri ve aylık abonelik.",
    url,
    image: [`${url}/img/hero-salon-1.jpg`, `${url}/img/salon-genel.jpg`, `${url}/img/salon-giris.jpg`],
    logo: `${url}/icon.svg`,
    telephone: site.phone.replace(/[^0-9+]/g, ""),
    email: site.email,
    priceRange: `Masa saati ${site.tableHourly} TL`,
    currenciesAccepted: "TRY",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.street,
      postalCode: site.postalCode,
      addressLocality: "Fethiye",
      addressRegion: "Muğla",
      addressCountry: "TR",
    },
    areaServed: ["Fethiye", "Ölüdeniz", "Çalış", "Göcek", "Muğla"].map((n) => ({ "@type": "Place", name: n })),
    openingHoursSpecification: [{
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "10:00",
      closes: "23:59",
    }],
    hasMap: site.placeUrl,
    sameAs: [site.instagram, site.facebook],
    knowsAbout: ["Bilardo", "Bilardo salonu", "Amerikan bilardo", "Pool", "3 bant bilardo", "Karambol"],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "4 Amerikan pool masası", value: true },
      { "@type": "LocationFeatureSpecification", name: "4 adet 3 bant masa", value: true },
      { "@type": "LocationFeatureSpecification", name: "Kafe / içecek", value: true },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Masa kiralama, bilardo dersleri ve abonelikler",
      itemListElement: [
        { "@type": "Offer", name: "Bilardo masası (1 saat) – Amerikan pool veya 3 bant", price: site.tableHourly, priceCurrency: "TRY" },
        { "@type": "Offer", name: "Tek bilardo dersi (1 saat)", price: HOURLY, priceCurrency: "TRY" },
        ...subscriptions.map((s) => ({ "@type": "Offer", name: `Aylık abonelik – ${s.name}`, price: Math.round(subPrice(s)), priceCurrency: "TRY" })),
      ],
    },
  };

  const courses = Object.values(branches).flatMap((br) =>
    br.levels.map((l) => ({
      "@type": "Course",
      name: `${br.label} – ${l.name}`,
      description: l.description,
      inLanguage: "tr",
      provider: { "@id": org },
      offers: { "@type": "Offer", category: "Paid", price: Math.round(packagePrice(l)), priceCurrency: "TRY" },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "Onsite",
        courseWorkload: `PT${l.hours}H`,
        location: { "@id": org },
      },
    }))
  );

  const website = { "@type": "WebSite", "@id": `${url}/#site`, url, name: site.name, inLanguage: "tr-TR", publisher: { "@id": org } };

  return { "@context": "https://schema.org", "@graph": [website, business, ...courses] };
}
