// Site dilleri: Türkçe (kök adresler), İngilizce (/en), Rusça (/ru)
import { site } from "@/lib/data";

export const LANGS = ["tr", "en", "ru"];
export const LANG_LABEL = { tr: "TR", en: "EN", ru: "RU" };
export const LANG_NAME = { tr: "Türkçe", en: "English", ru: "Русский" };
export const prefix = (lang) => (lang === "tr" ? "" : `/${lang}`);
export const home = (lang) => prefix(lang) || "/";
export const livePath = (lang) => (lang === "tr" ? "/canli" : `/${lang}/live`);
const LOCALE = { tr: "tr-TR", en: "en-GB", ru: "ru-RU" };
export const locale = (lang) => LOCALE[lang] || "tr-TR";

const H = site.tableHourly;
const HOURS = `${site.opens} – ${site.closes}`;

// WhatsApp'tan masa ayırtma linki (ziyaretçinin dilinde hazır mesaj)
export function waLink(lang = "tr", masa) {
  const text = {
    tr: `Merhaba, ${masa ? masa + " " : ""}masa ayırtmak istiyorum. Gün ve saat: `,
    en: `Hello, I'd like to book ${masa ? "a " + masa : "a"} table. Day and time: `,
    ru: `Здравствуйте! Хочу забронировать стол${masa ? ` (${masa})` : ""}. День и время: `,
  }[lang] || "";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

const tr = {
  nav: {
    home: "Ana sayfa", tables: "Masalar & Fiyat", salon: "Salon", reviews: "Yorumlar", location: "Konum",
    announcements: "Duyurular", live: "Canlı", lessons: "Dersler", book: "Masa Ayırt", menu: "Menüyü aç/kapat",
    mHome: "🏠 Ana Sayfa", mTables: "🎱 Masalar & Fiyat", mSalon: "🏆 Salon", mReviews: "⭐ Google Yorumları",
    mLocation: "📍 Konum & Yol Tarifi", mAnnouncements: "📣 Duyurular", mLive: "🔴 Canlı Yayın", mLessons: "🎓 Dersler",
    language: "Dil",
  },
  hero: {
    script: "Bilardo Keyfinin Adresi", sr: "Fethiye Bilardo Salonu – ",
    l1: "Masan Seni", l2: "Bekliyor,", l3: "Hemen Yerini Ayırt!",
    desc: ["Arkadaşlarını topla, sana en uygun masayı seç", "ve bilardo keyfine hemen başla!"],
    wa: "WhatsApp’tan Rezervasyon", see: "Masaları İncele",
    features: [[`${H} TL`, "/ Saat"], [HOURS, "Arası"], ["4 Amerikan", "Bilardo Masası"], ["4 Üç Bant", "Turnuva Masası"], ["Profesyonel", "Ortam"]],
  },
  salon: {
    eyebrow: "Fethiye Bilardo Akademisi", title: ["Bilardo tutkunları için ", "doğru adres"],
    intro: site.salonIntro, tag: "🎱 Turnuva masaları",
    alts: ["Fethiye Bilardo Akademi salonu – Amerikan pool ve 3 bant masaları", "Fethiye Bilardo Akademi – Zeri Tournament 3 bant masası", "Fethiye Bilardo Akademi girişi, Taşyaka", "Salondaki kupa ve ödül köşesi", "Salondaki bilardo masaları"],
    features: [
      ["Çay, kahve ve atıştırmalık", "Soğuk ve sıcak içecekler, tost. Oyun aralarında bekleme alanında dinlen."],
      ["Aileyle, arkadaşlarla", "Masalar arası geniş, ortam sakin; eşinle, çocuklarınla rahatça gelebilirsin."],
      ["Her gün açık", site.workingHours],
      ["Salon", site.address],
    ],
    book: "Masa Ayırt",
  },
  tables: {
    eyebrow: "Masalar & fiyat", title: ["8 turnuva maç masası, ", `saati ${H} TL`],
    desc: "4 Amerikan ve 4 profesyonel 3 bant turnuva maç masası. İkisinde de aynı fiyat; gel boş masaya geç ya da WhatsApp'tan önceden masanı ayırt.",
    count: (n) => `${n} masa`, photo: (i, a) => `Fotoğraf ${i}: ${a}`, perHour: "/ saat", book: "Masa Ayırt",
    open: `Her gün ${HOURS} açığız.`,
    items: {
      amerikan: { name: "Amerikan Turnuva Maç Masası", short: "Amerikan", desc: "4 adet Zeri Tournament Amerikan pool turnuva maç masası. 8 top, 9 top ve 10 top için cepli, maç ölçülerinde masalar." },
      ucbant: { name: "Profesyonel 3 Bant Turnuva Maç Masası", short: "3 Bant", desc: "4 adet profesyonel 3 bant (karambol) turnuva maç masası; Zeri Tournament ve Gabriels." },
    },
  },
  reviews: {
    eyebrow: "Google yorumları", title: ["Gelenler ", "ne diyor?"],
    badge: (s, c) => `Google'da ${s} puan, ${c} yorum`, count: (c) => `${c} Google yorumu`, stars: (n) => `${n} yıldız`,
    label: "Google yorumu", all: "Tüm yorumları Google'da gör", source: (d) => `Yorumlar Google Haritalar'dan alınmıştır (${d}).`,
    asOf: "Aralık 2026", translated: null,
  },
  location: {
    eyebrow: "Konum", title: ["Taşyaka'da bizi ", "kolay bulursun"], hours: site.workingHours, address: site.address,
    book: "Masa Ayırt", directions: "Yol Tarifi", mapTitle: "Fethiye Bilardo Akademi harita konumu", hl: "tr",
  },
  faq: { eyebrow: "SSS", title: "Sık sorulan", accent: "sorular" },
  lessons: {
    title: "Ders de veriyoruz", text: "Amerikan pool ve 3 bant için başlangıçtan ileri seviyeye birebir dersler ve aylık abonelik.",
    links: [["/kurslar", "Dersler"], ["/abonelik", "Abonelik"]],
  },
  footer: {
    tagline: site.tagline, about: `4 Amerikan ve 4 adet 3 bant masa · masa saati ${H} TL. Birebir bilardo dersi de veriyoruz.`,
    contact: "İletişim", address: "Adres", addressText: site.address, hours: site.workingHours, privacy: "Gizlilik politikası", wa: "WhatsApp’tan yaz",
  },
  ticker: { label: "3 Bant Haberleri", aria: "3 bant bilardo haberleri" },
  live: {
    eyebrow: "Canlı yayın", title: ["Masalardan ", "canlı"],
    on: (n) => `${n} masadan canlı yayın açık. Maçları buradan izle, boş masa varsa hemen gel.`,
    off: "Masalarımızdan canlı yayın çok yakında burada. Maçları evden izleyebilecek, boş masa var mı görebileceksin.",
    soon: "Yakında", error: "Yayına şu an ulaşılamıyor", badge: "CANLI", full: "Tam ekran", view: "canlı görüntü",
    table: (kind, n) => `${kind === "ucbant" ? "3 Bant" : "Amerikan"} – Masa ${n}`,
    foot: ["Masa ayırtmak için ", "WhatsApp'tan yaz", " ya da ara: "],
  },
  faqs: [
    { q: "Fethiye Bilardo Akademi'de masa ücreti ne kadar?", a: `Masa saati ${H} TL. Amerikan pool ve 3 bant masalarında aynı ücret geçerli.` },
    { q: "Gelmeden önce masa ayırtmam gerekiyor mu?", a: "Gerek yok, gelip boş masada oynayabilirsin. Akşamları ve hafta sonu masaların dolu olmaması için WhatsApp'tan önceden masa ayırtmanı öneririz." },
    { q: "Salonda hangi masalar var?", a: "4 Amerikan turnuva maç masası ve 4 profesyonel 3 bant (karambol) turnuva maç masası, toplam 8 masa var." },
    { q: "Salon nerede ve kaçta açık?", a: `${site.street}, Fethiye. Her gün ${HOURS} arası açığız.` },
    { q: "Yiyecek ve içecek var mı?", a: "Evet. Çay, kahve, soğuk ve sıcak içecekler ile tost gibi atıştırmalıklar var. Oyun aralarında bekleme alanında oturup dinlenebilirsin." },
    { q: "Aileyle ya da çocuklarla gelinir mi?", a: "Tabii. Salon temiz ve nezih; ailesiyle, eşiyle, arkadaşlarıyla gelen çok misafirimiz var." },
    { q: "Bilardo dersi de veriyor musunuz?", a: "Evet. Amerikan pool ve 3 bant için başlangıçtan ileri seviyeye birebir dersler ve aylık abonelik paketleri var; detaylar Dersler sayfasında." },
  ],
};

const en = {
  nav: {
    home: "Home", tables: "Tables & Prices", salon: "Venue", reviews: "Reviews", location: "Location",
    announcements: null, live: "Live", lessons: null, book: "Book a Table", menu: "Open/close menu",
    mHome: "🏠 Home", mTables: "🎱 Tables & Prices", mSalon: "🏆 Venue", mReviews: "⭐ Google Reviews",
    mLocation: "📍 Location & Directions", mAnnouncements: null, mLive: "🔴 Live Stream", mLessons: null,
    language: "Language",
  },
  hero: {
    script: "Where Billiards Feels Good", sr: "Billiards Hall in Fethiye – ",
    l1: "Your Table", l2: "Is Waiting,", l3: "Book Your Spot Now!",
    desc: ["Gather your friends, pick the table that suits you", "and start playing right away!"],
    wa: "Book on WhatsApp", see: "See the Tables",
    features: [[`${H} TL`, "/ Hour"], [HOURS, "Daily"], ["4 American", "Pool Tables"], ["4 Three-Cushion", "Tournament Tables"], ["Professional", "Venue"]],
  },
  salon: {
    eyebrow: "Fethiye Billiards Academy", title: ["The right place for ", "billiards lovers"],
    intro: "A spacious, clean and friendly billiards hall in Taşyaka, Fethiye, with 4 American pool tables and 4 three-cushion tournament tables. Come with friends or family, grab a table, enjoy a tea or coffee and have a good time.",
    tag: "🎱 Tournament tables",
    alts: ["Fethiye Billiards Academy hall – American pool and three-cushion tables", "Fethiye Billiards Academy – Zeri Tournament three-cushion table", "Entrance of Fethiye Billiards Academy, Taşyaka", "Trophy corner in the hall", "Billiard tables in the hall"],
    features: [
      ["Tea, coffee and snacks", "Hot and cold drinks and toasted sandwiches. Relax in the lounge between games."],
      ["Family and friends welcome", "Plenty of space between tables and a calm atmosphere — bring your partner or kids."],
      ["Open every day", `Every day ${HOURS}`],
      ["Venue", "Taşyaka Mah. 240. Sk. No: 17, 48300 Fethiye / Muğla, Türkiye"],
    ],
    book: "Book a Table",
  },
  tables: {
    eyebrow: "Tables & prices", title: ["8 tournament tables, ", `${H} TL per hour`],
    desc: "4 American pool and 4 professional three-cushion tournament tables, same price for both. Walk in and take a free table, or book ahead on WhatsApp.",
    count: (n) => `${n} tables`, photo: (i, a) => `Photo ${i}: ${a}`, perHour: "/ hour", book: "Book a Table",
    open: `Open every day ${HOURS}.`,
    items: {
      amerikan: { name: "American Pool Tournament Table", short: "American pool", desc: "4 Zeri Tournament American pool tournament tables — regulation-size pocket tables for 8-ball, 9-ball and 10-ball." },
      ucbant: { name: "Professional Three-Cushion Tournament Table", short: "three-cushion", desc: "4 professional three-cushion (carom) tournament tables by Zeri Tournament and Gabriels." },
    },
  },
  reviews: {
    eyebrow: "Google reviews", title: ["What our guests ", "say"],
    badge: (s, c) => `Rated ${s} on Google from ${c} reviews`, count: (c) => `${c} Google reviews`, stars: (n) => `${n} stars`,
    label: "Google review", all: "See all reviews on Google", source: (d) => `Reviews from Google Maps (${d}), translated from Turkish.`,
    asOf: "December 2026", translated: "Translated from Turkish",
    texts: [
      "They've built a quality, respectable place. The tables, cues and balls are excellent and everything is brand new. The service was great too. I'd easily rank it number one in Fethiye — you can comfortably go with friends or family.",
      "A very classy billiards hall in Fethiye that you can visit with your family. Professional three-cushion and American pool tables. A place that offers its guests everything down to the finest detail, just as you'd imagine. Now when we think of Fethiye, the first place that comes to mind is \"FETHİYE BİLARDO AKADEMİ\" 🏆",
      "The tables and cues are very well kept, and the place has a respectable, airy feel. A great spot to spend a pleasant time. The young university student working there adds a lot with his attention, smile and energy. Highly recommended.",
      "The most professional place to play billiards in Fethiye, and extremely professional when it comes to cleanliness and tidiness. The staff are very polite and respectful, which gives the place a special atmosphere. A place where you can have a really nice time. Thank you, Fethiye Bilardo Akademi 🙏",
      "A really nice hall. You don't bump into the next table while playing. There's a nice, comfortable waiting area for relaxing or waiting your turn. The tea was always fresh. A place you can easily visit with your wife or girlfriend.",
      "We went with our friends. A place where you can play billiards and enjoy your drinks at ease. For food they had toasted sandwiches — I tried one and it was very good. The whole place, toilets included, was very clean. Recommended.",
    ],
  },
  location: {
    eyebrow: "Location", title: ["Easy to find us ", "in Taşyaka"], hours: `Every day ${HOURS}`,
    address: "Taşyaka Mah. 240. Sk. No: 17, 48300 Fethiye / Muğla, Türkiye",
    book: "Book a Table", directions: "Directions", mapTitle: "Fethiye Billiards Academy on the map", hl: "en",
  },
  faq: { eyebrow: "FAQ", title: "Frequently asked", accent: "questions" },
  lessons: {
    title: "We also teach", text: "One-to-one American pool and three-cushion lessons, from beginner to advanced. Message us on WhatsApp to arrange a lesson.",
    links: null, wa: "Ask about lessons",
  },
  footer: {
    tagline: "American pool and three-cushion billiards hall in Taşyaka, Fethiye",
    about: `4 American pool and 4 three-cushion tables · ${H} TL per table per hour. One-to-one billiards lessons available.`,
    contact: "Contact", address: "Address", addressText: "Taşyaka Mah. 240. Sk. No: 17, 48300 Fethiye / Muğla, Türkiye",
    hours: `Every day ${HOURS}`, privacy: "Privacy policy (Turkish)", wa: "Message us on WhatsApp",
  },
  ticker: { label: "Three-Cushion News", aria: "Three-cushion billiards news" },
  live: {
    eyebrow: "Live stream", title: ["Live from ", "our tables"],
    on: (n) => `Live stream is on from ${n} table${n > 1 ? "s" : ""}. Watch the matches here, and if a table is free, come on over.`,
    off: "Live streams from our tables are coming soon. You'll be able to watch matches from home and see if a table is free.",
    soon: "Coming soon", error: "The stream can't be reached right now", badge: "LIVE", full: "Full screen", view: "live view",
    table: (kind, n) => `${kind === "ucbant" ? "Three-cushion" : "American pool"} – Table ${n}`,
    foot: ["To book a table, ", "message us on WhatsApp", " or call: "],
  },
  faqs: [
    { q: "How much does a table cost at Fethiye Billiards Academy?", a: `${H} TL per table per hour. The same price applies to American pool and three-cushion tables.` },
    { q: "Do I need to book a table before coming?", a: "No, you can walk in and play on any free table. In the evenings and at weekends we recommend booking ahead on WhatsApp so you're sure to get a table." },
    { q: "What tables do you have?", a: "4 American pool tournament tables and 4 professional three-cushion (carom) tournament tables — 8 tables in total." },
    { q: "Where are you and what are your opening hours?", a: `${site.street}, Fethiye. We're open every day from ${site.opens} to ${site.closes} (midnight).` },
    { q: "Do you serve food and drinks?", a: "Yes. Tea, coffee, hot and cold drinks, and snacks such as toasted sandwiches. You can relax in the lounge between games." },
    { q: "Can I come with family or children?", a: "Of course. The hall is clean and friendly, and many of our guests come with their family, partner or friends." },
    { q: "Do you give billiards lessons?", a: "Yes. One-to-one American pool and three-cushion lessons from beginner to advanced. Message us on WhatsApp for details." },
  ],
};

const ru = {
  nav: {
    home: "Главная", tables: "Столы и цены", salon: "Зал", reviews: "Отзывы", location: "Как добраться",
    announcements: null, live: "Трансляция", lessons: null, book: "Забронировать", menu: "Открыть/закрыть меню",
    mHome: "🏠 Главная", mTables: "🎱 Столы и цены", mSalon: "🏆 Зал", mReviews: "⭐ Отзывы Google",
    mLocation: "📍 Адрес и маршрут", mAnnouncements: null, mLive: "🔴 Прямая трансляция", mLessons: null,
    language: "Язык",
  },
  hero: {
    script: "Место для любителей бильярда", sr: "Бильярдный клуб в Фетхие – ",
    l1: "Ваш стол", l2: "уже ждёт,", l3: "Бронируйте сейчас!",
    desc: ["Собирайте друзей, выбирайте подходящий стол", "и начинайте игру!"],
    wa: "Бронь в WhatsApp", see: "Посмотреть столы",
    features: [[`${H} TL`, "/ час"], [HOURS, "Ежедневно"], ["4 стола", "американский пул"], ["4 стола", "для трёх бортов"], ["Профессиональный", "зал"]],
  },
  salon: {
    eyebrow: "Fethiye Bilardo Akademi", title: ["Лучшее место для ", "любителей бильярда"],
    intro: "Просторный, чистый и уютный бильярдный клуб в районе Ташьяка в Фетхие: 4 стола для американского пула и 4 турнирных стола для карамболя в три борта. Приходите с друзьями или семьёй, берите стол, пейте чай или кофе и отдыхайте.",
    tag: "🎱 Турнирные столы",
    alts: ["Зал Fethiye Bilardo Akademi – столы для пула и карамболя", "Fethiye Bilardo Akademi – стол Zeri Tournament для трёх бортов", "Вход в Fethiye Bilardo Akademi, Ташьяка", "Уголок с кубками в зале", "Бильярдные столы в зале"],
    features: [
      ["Чай, кофе и закуски", "Горячие и холодные напитки, тосты. Между партиями можно отдохнуть в зоне ожидания."],
      ["С семьёй и друзьями", "Между столами много места, спокойная атмосфера — приходите с супругой или детьми."],
      ["Открыто каждый день", `Ежедневно ${HOURS}`],
      ["Зал", "Taşyaka Mah. 240. Sk. No: 17, 48300 Fethiye / Muğla, Турция"],
    ],
    book: "Забронировать стол",
  },
  tables: {
    eyebrow: "Столы и цены", title: ["8 турнирных столов, ", `${H} TL в час`],
    desc: "4 стола для американского пула и 4 профессиональных турнирных стола для трёх бортов. Цена одинаковая. Приходите и садитесь за свободный стол или забронируйте заранее в WhatsApp.",
    count: (n) => `${n} стола`, photo: (i, a) => `Фото ${i}: ${a}`, perHour: "/ час", book: "Забронировать",
    open: `Открыто каждый день ${HOURS}.`,
    items: {
      amerikan: { name: "Турнирный стол для американского пула", short: "американский пул", desc: "4 турнирных стола Zeri Tournament для американского пула: столы с лузами стандартного размера для «восьмёрки», «девятки» и «десятки»." },
      ucbant: { name: "Профессиональный турнирный стол для трёх бортов", short: "три борта", desc: "4 профессиональных турнирных стола для карамболя в три борта от Zeri Tournament и Gabriels." },
    },
  },
  reviews: {
    eyebrow: "Отзывы Google", title: ["Что говорят ", "наши гости"],
    badge: (s, c) => `Оценка ${s} в Google, ${c} отзывов`, count: (c) => `${c} отзывов в Google`, stars: (n) => `${n} звёзд`,
    label: "Отзыв в Google", all: "Все отзывы в Google", source: (d) => `Отзывы с Google Карт (${d}), перевод с турецкого.`,
    asOf: "декабрь 2026", translated: "Перевод с турецкого",
    texts: [
      "Сделали качественное, приличное заведение. Столы, кии и шары отличные, всё новое, обслуживание тоже было хорошим. Смело могу поставить на первое место в Фетхие — можно спокойно приходить с друзьями или семьёй.",
      "Очень элитный бильярдный клуб в Фетхие, куда можно прийти всей семьёй. Есть профессиональные столы для трёх бортов и американского пула. Заведение, где всё продумано до мелочей, как вы и мечтали. Теперь, когда мы говорим «Фетхие», первым вспоминается «FETHİYE BİLARDO AKADEMİ» 🏆",
      "Столы и кии в отличном состоянии, атмосфера приличная и просторная. Здесь приятно провести время. Внимание, улыбка и энергия молодого сотрудника-студента придают месту особое очарование. Однозначно рекомендую.",
      "Самое профессиональное место для игры в бильярд в Фетхие, чистота и порядок на высшем уровне. Очень вежливый и приятный персонал создаёт особую атмосферу. Здесь можно с удовольствием провести время. Спасибо, Fethiye Bilardo Akademi 🙏",
      "Очень хороший зал. Во время игры не мешаешь соседним столам. Есть удобная зона, где можно отдохнуть или подождать своей очереди. Чай всегда свежий. Сюда спокойно можно прийти с женой или девушкой.",
      "Ходили с друзьями. Здесь можно играть в бильярд и спокойно пить напитки. Из еды были тосты — попробовал, очень вкусно. Всё очень чисто, включая туалеты. Рекомендую.",
    ],
  },
  location: {
    eyebrow: "Как добраться", title: ["Нас легко найти ", "в Ташьяке"], hours: `Ежедневно ${HOURS}`,
    address: "Taşyaka Mah. 240. Sk. No: 17, 48300 Fethiye / Muğla, Турция",
    book: "Забронировать стол", directions: "Маршрут", mapTitle: "Fethiye Bilardo Akademi на карте", hl: "ru",
  },
  faq: { eyebrow: "Вопросы", title: "Частые", accent: "вопросы" },
  lessons: {
    title: "Мы также даём уроки", text: "Индивидуальные уроки американского пула и карамболя в три борта — от начального до продвинутого уровня. Напишите нам в WhatsApp, чтобы договориться.",
    links: null, wa: "Узнать об уроках",
  },
  footer: {
    tagline: "Бильярдный клуб в Ташьяке, Фетхие: американский пул и три борта",
    about: `4 стола для пула и 4 стола для трёх бортов · ${H} TL за стол в час. Есть индивидуальные уроки бильярда.`,
    contact: "Контакты", address: "Адрес", addressText: "Taşyaka Mah. 240. Sk. No: 17, 48300 Fethiye / Muğla, Турция",
    hours: `Ежедневно ${HOURS}`, privacy: "Политика конфиденциальности (на турецком)", wa: "Написать в WhatsApp",
  },
  ticker: { label: "Новости трёх бортов", aria: "Новости карамболя в три борта" },
  live: {
    eyebrow: "Прямая трансляция", title: ["Прямой эфир ", "с наших столов"],
    on: (n) => `Идёт трансляция со столов: ${n}. Смотрите матчи здесь, а если есть свободный стол — приходите.`,
    off: "Скоро здесь появятся прямые трансляции с наших столов. Вы сможете смотреть матчи из дома и видеть, есть ли свободный стол.",
    soon: "Скоро", error: "Трансляция сейчас недоступна", badge: "LIVE", full: "Во весь экран", view: "прямая трансляция",
    table: (kind, n) => `${kind === "ucbant" ? "Три борта" : "Американский пул"} – стол ${n}`,
    foot: ["Чтобы забронировать стол, ", "напишите нам в WhatsApp", " или позвоните: "],
  },
  faqs: [
    { q: "Сколько стоит стол в Fethiye Bilardo Akademi?", a: `${H} TL за стол в час. Цена одинаковая для американского пула и для трёх бортов.` },
    { q: "Нужно ли бронировать стол заранее?", a: "Нет, можно прийти и играть за любым свободным столом. Вечером и в выходные советуем бронировать заранее в WhatsApp, чтобы стол точно был свободен." },
    { q: "Какие столы есть в зале?", a: "4 турнирных стола для американского пула и 4 профессиональных турнирных стола для карамболя в три борта — всего 8 столов." },
    { q: "Где вы находитесь и когда работаете?", a: `${site.street}, Фетхие. Работаем каждый день с ${site.opens} до ${site.closes} (полночь).` },
    { q: "Есть ли еда и напитки?", a: "Да. Чай, кофе, горячие и холодные напитки, а также закуски, например тосты. Между партиями можно отдохнуть в зоне ожидания." },
    { q: "Можно ли прийти с семьёй или детьми?", a: "Конечно. Зал чистый и уютный, многие гости приходят с семьёй, супругами или друзьями." },
    { q: "Вы даёте уроки бильярда?", a: "Да. Индивидуальные уроки американского пула и трёх бортов от начального до продвинутого уровня. Подробности — в WhatsApp." },
  ],
};

const DICT = { tr, en, ru };
export const dict = (lang = "tr") => DICT[lang] || tr;

// hreflang bağlantıları (sayfa yolu: "" ana sayfa, "live" canlı yayın)
export function languageAlternates(page = "") {
  const tr = page === "live" ? "/canli" : "/";
  const en = page === "live" ? "/en/live" : "/en";
  const ru = page === "live" ? "/ru/live" : "/ru";
  return { "tr-TR": tr, en, ru, "x-default": tr };
}
