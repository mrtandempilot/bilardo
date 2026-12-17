import { site } from "@/lib/data";

const u = (p) => `${site.url}${p}`;
const homeAlt = { languages: { tr: u("/"), en: u("/en"), ru: u("/ru") } };
const liveAlt = { languages: { tr: u("/canli"), en: u("/en/live"), ru: u("/ru/live") } };

export default function sitemap() {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: "weekly", priority: 1, alternates: homeAlt },
    { url: u("/en"), lastModified: now, changeFrequency: "weekly", priority: 0.9, alternates: homeAlt },
    { url: u("/ru"), lastModified: now, changeFrequency: "weekly", priority: 0.9, alternates: homeAlt },
    { url: u("/kurslar"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: u("/abonelik"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: u("/duyurular"), lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: u("/canli"), lastModified: now, changeFrequency: "daily", priority: 0.6, alternates: liveAlt },
    { url: u("/en/live"), lastModified: now, changeFrequency: "daily", priority: 0.5, alternates: liveAlt },
    { url: u("/ru/live"), lastModified: now, changeFrequency: "daily", priority: 0.5, alternates: liveAlt },
    { url: u("/gizlilik"), lastModified: new Date("2026-10-22"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
