import { site } from "@/lib/data";

export default function sitemap() {
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/kurslar`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/abonelik`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/duyurular`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.6 },
    { url: `${site.url}/canli`, lastModified: new Date(), changeFrequency: "daily", priority: 0.6 },
    { url: `${site.url}/gizlilik`, lastModified: new Date("2026-10-22"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
