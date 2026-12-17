// CANLI YAYIN AYARLARI
// Her masa için yayın adresini "url" alanına yaz. Boş bırakılanlar "Yakında" görünür.
// Desteklenen adresler:
//  - YouTube canlı yayın: "https://www.youtube.com/watch?v=VIDEO_ID" ya da "https://youtu.be/VIDEO_ID"
//  - HLS akışı (kamera sunucusu / go2rtc / MediaMTX): "https://.../index.m3u8"
//  - MJPEG / anlık görüntü: "https://.../video.mjpg" (type: "mjpeg")
//  - Başka bir yayın sayfası (iframe): "https://..." (type: "iframe")
// Not: Site https olduğu için adreslerin de https olması gerekir; http://IP adresleri tarayıcıda açılmaz.
export const streams = [
  { masa: 1, ad: "3 Bant – Masa 1", url: "" },
  { masa: 2, ad: "3 Bant – Masa 2", url: "" },
  { masa: 3, ad: "3 Bant – Masa 3", url: "" },
  { masa: 4, ad: "3 Bant – Masa 4", url: "" },
  { masa: 5, ad: "Amerikan – Masa 5", url: "" },
  { masa: 6, ad: "Amerikan – Masa 6", url: "" },
  { masa: 7, ad: "Amerikan – Masa 7", url: "" },
  { masa: 8, ad: "Amerikan – Masa 8", url: "" },
];

export function streamKind(s) {
  if (!s.url) return "none";
  if (s.type) return s.type;
  if (/youtube\.com|youtu\.be/.test(s.url)) return "youtube";
  if (/\.m3u8(\?|$)/.test(s.url)) return "hls";
  if (/\.(mjpg|mjpeg)(\?|$)/i.test(s.url)) return "mjpeg";
  return "iframe";
}

export function youtubeId(url) {
  const m = url.match(/(?:v=|youtu\.be\/|live\/|embed\/)([\w-]{11})/);
  return m ? m[1] : "";
}
