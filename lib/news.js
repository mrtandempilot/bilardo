// 3 bant bilardo haberleri: Google News RSS'ten, saatte bir yenilenir (ISR).
const FEED =
  "https://news.google.com/rss/search?q=%223+bant%22+bilardo+OR+karambol&hl=tr&gl=TR&ceid=TR:tr";

const decode = (s = "") =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .trim();

const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : "";
};

export function parseNews(xml, limit = 15) {
  const items = [];
  const seen = new Set();
  for (const block of xml.match(/<item>[\s\S]*?<\/item>/g) || []) {
    const source = tag(block, "source");
    let title = tag(block, "title");
    if (source && title.endsWith(` - ${source}`)) title = title.slice(0, -(source.length + 3));
    const link = tag(block, "link");
    const date = new Date(tag(block, "pubDate"));
    if (!title || !link || !/bant|karambol|bilardo/i.test(title)) continue;
    const key = title.toLocaleLowerCase("tr");
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({ title, link, source, date: isNaN(date) ? null : date.toISOString() });
  }
  return items.sort((a, b) => (b.date || "").localeCompare(a.date || "")).slice(0, limit);
}

export async function getCaromNews() {
  try {
    const res = await fetch(FEED, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
      headers: { "User-Agent": "Mozilla/5.0 (compatible; FethiyeBilardo/1.0)" },
    });
    if (!res.ok) return [];
    return parseNews(await res.text());
  } catch {
    return []; // haber alınamazsa şerit hiç gösterilmez
  }
}
