// 3 bant bilardo haberleri: UMB (umb-carom.org) + Google News RSS, saatte bir yenilenir (ISR).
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
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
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

async function getGoogleNews() {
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

// ---------- UMB (Union Mondiale de Billard) ----------
const UMB = "https://www.umb-carom.org";
const UNITS = { minute: [60e3, "dakika"], hour: [36e5, "saat"], day: [864e5, "gün"], week: [6048e5, "hafta"], month: [2592e6, "ay"], year: [31536e6, "yıl"] };

// "1 week ago" → { date, label: "1 hafta önce" }
function relative(text) {
  const m = String(text).toLowerCase().match(/(\d+|an?|one)\s+(minute|hour|day|week|month|year)s?\s+ago/);
  if (!m) return { date: null, label: "" };
  const n = /^\d+$/.test(m[1]) ? Number(m[1]) : 1;
  const [ms, tr] = UNITS[m[2]];
  return { date: new Date(Date.now() - n * ms).toISOString(), label: `${n} ${tr} önce` };
}

const strip = (s = "") => decode(s.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const kisalt = (s, n = 110) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s);

export function parseUmb(html, limit = 6) {
  const items = [];
  for (const part of html.split('<a href="/news/').slice(1)) {
    const id = (part.match(/^(\d+)"/) || [])[1];
    if (!id) continue;
    const body = part.slice(0, part.indexOf("</a>"));
    const title = strip((body.match(/<h2[^>]*>([\s\S]*?)<\/h2>/) || [])[1]);
    if (!title) continue;
    const sub = strip((body.match(/<\/h2>\s*<p[^>]*>([\s\S]*?)<\/p>/) || [])[1]);
    const ago = strip((body.match(/<p class="text-sm text-gray-500[^"]*">([\s\S]*?)<\/p>/) || [])[1]);
    const { date, label } = relative(ago);
    items.push({ title: sub ? kisalt(`${title}: ${sub}`) : title, link: `${UMB}/news/${id}`, source: "UMB", date, when: label, umb: true });
    if (items.length >= limit) break;
  }
  return items;
}

async function getUmbNews() {
  try {
    const res = await fetch(`${UMB}/news`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
      headers: { "User-Agent": "Mozilla/5.0 (compatible; FethiyeBilardo/1.0)" },
    });
    if (!res.ok) return [];
    return parseUmb(await res.text());
  } catch {
    return [];
  }
}

// Şerit için: UMB + Google News, yeniden eskiye
export async function getCaromNews() {
  const [umb, google] = await Promise.all([getUmbNews(), getGoogleNews()]);
  return [...umb, ...google.slice(0, 12)].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
}
