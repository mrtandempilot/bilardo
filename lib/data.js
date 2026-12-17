// Tüm içerik, salon bilgileri, dersler ve fiyatlar
export const site = {
  name: "Fethiye Bilardo Akademisi",
  url: "https://fethiyebilardo.com",
  tagline: "Fethiye Taşyaka'da Amerikan pool ve 3 bant bilardo salonu",
  city: "Fethiye",
  phone: "+90 (539) 616 22 23",
  whatsapp: "905396162223",
  email: "fethiyebilardoakademi@gmail.com",
  instagram: "https://www.instagram.com/fethiyebilardoakademi/",
  facebook: "https://www.facebook.com/fethiyebilardoakadem",
  address: "Taşyaka Mah. 240. Sk. No: 17, 48300 Fethiye / Muğla",
  street: "Taşyaka Mah. 240. Sk. No: 17",
  postalCode: "48300",
  // Google Haritalar: yol tarifi (telefonda Haritalar uygulamasını açar) ve işletme sayfası
  mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=Fethiye%20Bilardo%20Akademi&destination_place_id=ChIJDVgOaVdDwBQR_hALWSb1oQA",
  placeUrl: "https://www.google.com/maps/place/?q=place_id:ChIJDVgOaVdDwBQR_hALWSb1oQA",
  workingHours: "Her gün 10:00 – 00:00",
  opens: "10:00",
  closes: "00:00",
  tableHourly: 300, // TL, masa saati
  salonIntro: "Fethiye Taşyaka'da 4 Amerikan ve 4 adet 3 bant turnuva masasıyla ferah, temiz ve nezih bir bilardo salonu. Arkadaşınla ya da ailenle gel; masanı al, çayını kahveni iç, keyfine bak.",
  stats: [
    { value: "8 masa", label: "4 Amerikan · 4 adet 3 bant", icon: "Target" },
    { value: "300 TL", label: "Masa saati", icon: "Award" },
    { value: "4,9 ★", label: "80+ Google yorumu", icon: "Star" },
    { value: "10:00 – 00:00", label: "Her gün açık", icon: "Clock" }
  ]
};

// Salondaki masalar
export const tables = [
  {
    key: "amerikan",
    name: "Amerikan Turnuva Maç Masası",
    short: "Amerikan",
    count: 4,
    desc: "4 adet Zeri Tournament Amerikan pool turnuva maç masası. 8 top, 9 top ve 10 top için cepli, maç ölçülerinde masalar.",
    photos: [
      ["/img/masa-amerikan-1.jpg", "Fethiye Bilardo Akademi – Amerikan turnuva maç masaları"],
      ["/img/masa-amerikan-2.jpg", "Zeri Tournament Amerikan pool masası"],
      ["/img/masa-amerikan-3.jpg", "Amerikan pool masalarında oyun"],
      ["/img/masa-amerikan-4.jpg", "Amerikan pool masası, dizilmiş toplar"],
    ],
  },
  {
    key: "ucbant",
    name: "Profesyonel 3 Bant Turnuva Maç Masası",
    short: "3 Bant",
    count: 4,
    desc: "4 adet profesyonel 3 bant (karambol) turnuva maç masası; Zeri Tournament ve Gabriels. Cepsiz, büyük maç masaları.",
    photos: [
      ["/img/masa-3bant-1.jpg", "Fethiye Bilardo Akademi – 3 bant turnuva maç masaları"],
      ["/img/masa-3bant-2.jpg", "LED ışıklı Zeri Tournament 3 bant masası"],
      ["/img/masa-3bant-3.jpg", "3 bant masalarında oyun"],
      ["/img/masa-3bant-4.jpg", "3 bant turnuva masasında maç"],
    ],
  },
];

// WhatsApp'tan masa ayırtma linki
export const masaWhatsApp = (masa) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Merhaba, ${masa ? masa + " " : ""}masa ayırtmak istiyorum. Gün ve saat: `)}`;

export const HOURLY = 2000; // TL, 1 saatlik özel ders

export const branches = {
  amerikan: {
    label: "Amerikan Pool (8 & 9 Top)",
    tag: "Pool Billiards",
    shortDesc: "Vuruş doğruluğu, beyaz top pozisyonu ve hatasız masa temizleme sanatı.",
    intro: "8 top, 9 top ve 10 top disiplinlerinde doğru duruş, düz ıstaka salınımı ve beyaz topun her vuruştan sonra bir sonraki hedefe santimetrik oturması için planlanmış adım adım profesyonel eğitim.",
    levels: [
      {
        key: "baslangic",
        name: "Temel Teknik & Mekanik",
        hours: 8,
        discount: 0.10,
        badge: "Giriş Seviyesi",
        description: "Istakayı doğru kavramak, omuz ve çene hattı hizalama ve düz ıstaka çıkışı.",
        topics: [
          "Doğru duruş geometrisi ve ağırlık merkezi dengesi",
          "Açık & kapalı köprü (bridge) çeşitleri ve kilitlenme",
          "Göz-ıstaka-hedef doğrusal nişan hattı oluşturma",
          "Stop shot (durdurma), Follow (takip) ve Draw (çekme) fiziği",
          "Top giriş açısı ve teğet çizgisi (90 derece kuralı)",
          "Resmi WPA 8-top kuralları ve faul disiplini"
        ]
      },
      {
        key: "orta",
        name: "Pozisyon Oyunu & Falso Dinamiği",
        hours: 10,
        discount: 0.10,
        badge: "Gelişmiş Seviye",
        description: "Beyaz topu istediğin bölgeye sürme, falso tepkileri ve 3 topluk seri planı.",
        topics: [
          "Sağ ve sol falso (English) ve beyaz topun saptırma açısı",
          "Banttan geri sekme açıları ve hız-falso dengesi",
          "3 top önceden pozisyon planlama (Runout Stratejisi)",
          "Kümeli ve kilitli topları güvenle açma teknikleri",
          "Temel safety (defansif vuruş) ve rakibi kilitleme",
          "9-top kırış (break) mekaniği ve top kontrolü"
        ]
      },
      {
        key: "ileri",
        name: "Usta Seviye & Turnuva Zihniyeti",
        hours: 12,
        discount: 0.10,
        badge: "Master / Turnuva",
        description: "Baskı altında hatasız masa bitirme, jump & masse vuruşlar ve psikolojik hazırlık.",
        topics: [
          "Karmaşık kombinasyonlar, kiss & carom vuruşları",
          "Jump (sıçratma) ve Masse vuruş teknikleri",
          "Elit seviye safety savaşları ve snooker'dan kaçış yolları",
          "Maksimum enerji aktarımıyla 9/10-top profesyonel break",
          "Vuruş öncesi 15 saniyelik zihinsel rutin (Pre-shot routine)",
          "Turnuva psikolojisi, maç yönetimi ve tempo kontrolü"
        ]
      }
    ]
  },
  ucbant: {
    label: "3 Bant Karambol (Carom)",
    tag: "3-Cushion Master",
    shortDesc: "Üç top, en az üç bant. Matematiksel açı hesaplama ve diamond sistemleri.",
    intro: "Delsiz masada saf fizik ve geometri! Elmas (diamond) sistemleri, falso katsayıları, vuruş hızı ve top kalınlığı analizleriyle karambol sanatında ustalaşın.",
    levels: [
      {
        key: "baslangic",
        name: "Karambol Temelleri & Kalınlık",
        hours: 8,
        discount: 0.10,
        badge: "Giriş Seviyesi",
        description: "Karambol vuruş hissiyatı, top kalınlıkları (1/8, 1/4, 1/2) ve vuruş ritmi.",
        topics: [
          "Karambol ıstaka tutuşu ve uzun strok dinamikleri",
          "Düz vuruş ve vuruş kalınlıklarının (1/8 - tam top) geometrisi",
          "Hız dereceleri (1-5 vites kuralı) ve masa boyu mesafe kontrolü",
          "Temel 1 ve 2 bant doğal dönüş yolları",
          "Karambol sayısı alma prensipleri ve faul kuralları",
          "Topların temas sonrası ayrılma enerjisi ve yönü"
        ]
      },
      {
        key: "orta",
        name: "Diamond Sistemi & Bricole",
        hours: 10,
        discount: 0.10,
        badge: "Sistemik Seviye",
        description: "Klasik 50-30 elmas sistemi, falso açıları ve önce banttan gelişler.",
        topics: [
          "Klasik Diamond Sistemi: Çıkış - 1. Bant = 3. Bant formülü",
          "Falsonun banttan sonraki ivmelenme ve açılma katsayısı",
          "Bricole (önce bant) vuruşlarında açı okuma",
          "Kısa-uzun-kısa ve uzun-kısa-uzun klasik yollar",
          "İkinci top kontrolü ve pozisyon bırakma düşüncesi",
          "Masa ısısı ve nemin bant tepkisine etkisi"
        ]
      },
      {
        key: "ileri",
        name: "İleri Sistemler & Turnuva Ustası",
        hours: 12,
        discount: 0.10,
        badge: "Pro Master",
        description: "Plus sistemi, Maestro, ters falso, kilit kurtarma ve seri karambol.",
        topics: [
          "Plus Sistemi ve Maestro kısa bant kombinasyonları",
          "Ters falso (reverse english) ile beklenmedik dönüş hatları",
          "Masse, piqué ve yüksek açılı kavisli kurtarma vuruşları",
          "Topları toplama (cadre mantığı) ve peş peşe 5+ seri yapma",
          "Turnuva seti taktiği: Ne zaman risk, ne zaman defans?",
          "Dünya standartlarında maç konsantrasyonu ve nefes disiplini"
        ]
      }
    ]
  }
};

export const subscriptions = [
  {
    key: "ay4",
    name: "Gelişim Paketi (Haftada 1)",
    lessons: 4,
    discount: 0.15,
    popular: false,
    badge: "Düzenli Hobi",
    note: "Haftada 1 ders ile ritmini kaybetmeden düzenli ilerlemek isteyen bilardoseverler için ideal.",
    features: [
      "Ayda 4 saat birebir antrenör eşliğinde özel ders",
      "Kişiye özel vuruş ve teknik analiz formu",
      "Ders günlerinde 1 saat ücretsiz serbest masa antrenmanı",
      "Tüm online video eğitim arşivine sınırsız erişim",
      "Antrenörle özel WhatsApp soru & pozisyon hattı"
    ]
  },
  {
    key: "ay8",
    name: "Turnuva & Master Paketi (Haftada 2)",
    lessons: 8,
    discount: 0.20,
    popular: true,
    badge: "En Çok Tercih Edilen",
    note: "Hızlı seviye atlamak, seri yapmak ve bölgesel turnuvalara hazırlanmak isteyen tutkulu oyuncular için.",
    features: [
      "Ayda 8 saat yoğun birebir antrenör eşliğinde özel ders",
      "Yüksek hızlı kamera ve lazer açı analiz seansları",
      "Haftalık 3 saat ücretsiz serbest antrenman masa hakkı",
      "Müfredat kitapçığı ve kişisel drill çizelgesi",
      "Turnuva ve lisans başvurusu danışmanlığı",
      "Tüm online video arşivi + yeni derslere öncelikli erişim"
    ]
  }
];

// Herkese açık örnek YouTube dersleri
export const freeVideos = [
  {
    id: "xkqNkdfro-I",
    branch: "amerikan",
    title: "Kusursuz Köprü (Bridge) ve Istaka Tutuşu",
    channel: "STARSHOT",
    duration: "11:20",
    views: "18.4K",
    highlight: "Sallantısız vuruşun 3 altın anahtarı"
  },
  {
    id: "FYBvMjLhTc8",
    branch: "amerikan",
    title: "Falso ve Bant Açısı ile Beyaz Top Pozisyonu",
    channel: "Allisonant Gr",
    duration: "14:45",
    views: "24.1K",
    highlight: "90 ve 30 derece teğet hatları"
  },
  {
    id: "np9M8vV1t54",
    branch: "ucbant",
    title: "3 Bant Diamond (Elmas) Sistemi Mantığı",
    channel: "3C Billiards BM",
    duration: "16:10",
    views: "42.8K",
    highlight: "Çıkış - Hedef = 3. Bant formülü"
  },
  {
    id: "0vaXMU1aPjI",
    branch: "ucbant",
    title: "Diamond Sisteminde Falso ve Açı Değişimleri",
    channel: "3C Billiards BM",
    duration: "19:05",
    views: "31.5K",
    highlight: "Masa hızı ve falso katsayısı uyumu"
  }
];

// Abonelere özel video dersler
// Videoyu yükleyince (YouTube'da "Liste dışı") ID'sini youtube alanına yaz: { ..., youtube: "VIDEO_ID" }
// Aktif abone giriş yapınca oynatılabilir hale gelir; youtube alanı olmayanlar "Yakında" görünür.
export const videos = [
  { id: "a1", branch: "amerikan", level: "Başlangıç", title: "Duruş Geometrisi & Göz-Hedef Hizalama", duration: "14:40", tag: "Temel Mekanik" },
  { id: "a2", branch: "amerikan", level: "Başlangıç", title: "Stop, Takip ve Çekme (Draw) Fiziği", duration: "18:15", tag: "Beyaz Top" },
  { id: "a3", branch: "amerikan", level: "Orta", title: "Kilitli Kümeleri Dağıtma & Kaçış Açıları", duration: "15:30", tag: "Strateji" },
  { id: "a4", branch: "amerikan", level: "İleri", title: "9-Top Kırış (Break) & Profesyonel Seri", duration: "21:05", tag: "Turnuva" },
  { id: "u1", branch: "ucbant", level: "Başlangıç", title: "Top Kalınlığını Santimetrik Okumak", duration: "16:20", tag: "Temel Karambol" },
  { id: "u2", branch: "ucbant", level: "Orta", title: "50-30 Diamond Sistemi İle Sayı Üretimi", duration: "24:45", tag: "Diamond Sistem" },
  { id: "u3", branch: "ucbant", level: "Orta", title: "Önce Banttan (Bricole) Hassas Vuruşlar", duration: "19:10", tag: "Bant Sanatı" },
  { id: "u4", branch: "ucbant", level: "İleri", title: "Plus & Maestro Sistemleri ile Seri Karambol", duration: "28:30", tag: "Master Class" }
];

// Google Haritalar yorumları (gerçek, olduğu gibi alındı). Güncellemek için Google'dan yeni yorumu buraya ekle.
export const googleRating = {
  score: 4.9,
  count: 80,
  asOf: "Aralık 2026",
  url: "https://maps.google.com/?cid=45587016301875454",
};

export const googleReviews = [
  {
    name: "Ibrahim Baraner",
    stars: 5,
    text: "Kaliteli nezih bir mekan yapmışlar masa,isteka top kalitesi çok iyi herşey yeni zaten hizmette güzeldi fethiyede 1. Sıraya yazabilirim rahatlıkla arkadaş çevresiyle ailenizle rahatlıkla gidebilirsiniz.",
  },
  {
    name: "Ramazan Tosun",
    stars: 5,
    text: "Fethiye'de ailecek gidebileceğiniz çok elit bir bilardo salonu.. Profesyonel 3 Bant ve Amerikan Bilardo Masaları mevcut.. Bir mekânın nasıl olmasını hayal ediyorsanız her şeyi en ince ayrıntısı ile müşterisinin hizmetine sunan bir işletme.. Artık Fethiye deyince aklımıza gelen ilk mekânın adı \"FETHİYE BİLARDO AKADEMİ\" 🏆",
  },
  {
    name: "Emin can Kemiş",
    stars: 5,
    text: "Masalar ve ıstakalar gayet bakımlı, ortamın nezih ve ferah bir havası var. Keyifle vakit geçirebileceğiniz bir yer. Üniversite öğrencisi genç arkadaşın ilgisi, güler yüzü ve enerjisi de mekana ayrı bir güzellik katıyor. Kesinlikle tavsiye ederim.",
  },
  {
    name: "Semih Kaba",
    stars: 5,
    text: "Fethiye’de en profesyonel anlamda bilardo oynayabilecek, temizlik ve tizilik konusunda son derece profesyonel bi yapım olmuş. Çalışanların son derece nezih ve kibar olması mekana ayrı bir atmosfer katıyor. Keyifle zaman geçirebileceğiniz bir ortam sağlamakta. Teşekkürler Fethiye Bilardo Akademi🙏",
  },
  {
    name: "Galip Ustun",
    stars: 5,
    text: "Çok güzel bir salon olmuş. Oyun oynatken yan masalar ile çarpışmıyorsunuz. Dinlenmek ya da sıra beklemek için güzel ve rahat bir bekleme alanı yapılmış. Çay sürekli tazeydi. Eşiniz veya kız arkadaşınız ile de rahatlıkla gidebileceğiniz bir yer olmuş.",
  },
  {
    name: "GEZ GÖR YE",
    stars: 5,
    text: "Mekana arkadaşlarımızla gittik. Bilardo oynayıp içeceklerini rahatlıkla yudumlayabileceğin bir mekan olmuş. Yiyecek olarak tost vardı denedim gayet güzeldi. Mekan tuvaletleri dahil çok temizdi. Tavsiye ederim.",
  },
];

// Ana sayfa (salon) soruları
export const salonFaqs = [
  {
    q: "Fethiye Bilardo Akademi'de masa ücreti ne kadar?",
    a: "Masa saati 300 TL. Amerikan pool ve 3 bant masalarında aynı ücret geçerli.",
  },
  {
    q: "Gelmeden önce masa ayırtmam gerekiyor mu?",
    a: "Gerek yok, gelip boş masada oynayabilirsin. Akşamları ve hafta sonu masaların dolu olmaması için WhatsApp'tan önceden masa ayırtmanı öneririz.",
  },
  {
    q: "Salonda hangi masalar var?",
    a: "4 Amerikan turnuva maç masası ve 4 profesyonel 3 bant (karambol) turnuva maç masası, toplam 8 masa var.",
  },
  {
    q: "Salon nerede ve kaçta açık?",
    a: "Taşyaka Mah. 240. Sk. No: 17, Fethiye. Her gün 10:00 – 00:00 arası açığız.",
  },
  {
    q: "Yiyecek ve içecek var mı?",
    a: "Evet. Çay, kahve, soğuk ve sıcak içecekler ile tost gibi atıştırmalıklar var. Oyun aralarında bekleme alanında oturup dinlenebilirsin.",
  },
  {
    q: "Aileyle ya da çocuklarla gelinir mi?",
    a: "Tabii. Salon temiz ve nezih; ailesiyle, eşiyle, arkadaşlarıyla gelen çok misafirimiz var.",
  },
  {
    q: "Bilardo dersi de veriyor musunuz?",
    a: "Evet. Amerikan pool ve 3 bant için başlangıçtan ileri seviyeye birebir dersler ve aylık abonelik paketleri var; detaylar Dersler sayfasında.",
  },
];

// Ders / kurs soruları (/kurslar sayfası)
export const faqs = [
  {
    q: "Fethiye'de bilardo dersi ücreti ne kadar?",
    a: "Birebir özel bilardo dersi saatlik 2.000 TL'dir. 8, 10 ve 12 saatlik kurs paketlerinde ve aylık aboneliklerde indirim uygulanır; güncel paket fiyatları bu sayfada yazar."
  },
  {
    q: "Bilardo dersleri Fethiye'de nerede yapılıyor?",
    a: "Dersler Fethiye Taşyaka Mahallesi'nde (240. Sokak No: 17), turnuva standartlarındaki masalarda birebir yapılır. Yol tarifi için WhatsApp'tan yazabilir ya da telefonla arayabilirsiniz. Ölüdeniz, Çalış ve Göcek'ten gelen öğrencilerimiz de var."
  },
  {
    q: "Daha önce hiç bilardo oynamadım, sıfırdan başlayabilir miyim?",
    a: "Kesinlikle! Öğrencilerimizin yaklaşık %60'ı ilk kez ıstaka tutan kişilerden oluşuyor. Derslerimiz birebir olduğu için tamamen sizin öğrenme hızınıza göre ilerler ve doğru alışkanlıkları en baştan edinmenizi sağlar."
  },
  {
    q: "Kendi ıstakam olmalı mı, yoksa salonda temin ediliyor mu?",
    a: "Akademimizde eğitim süresince profesyonel ağırlık ve uç dengesine sahip ıstakalar tamamen ücretsiz kullanımınıza sunulur. İlerleyen süreçte kendi ıstakanızı almak isterseniz bütçenize göre doğru ıstaka ve uç seçimi konusunda da danışmanlık veriyoruz."
  },
  {
    q: "Ders saatleri nasıl belirleniyor?",
    a: "Haftanın 7 günü salonun açık olduğu saatlerde sizin takviminize göre esnek randevu sistemiyle planlanır. İptal veya ertelemeleri 24 saat önceden bildirerek telafi dersi alabilirsiniz."
  },
  {
    q: "Amerikan bilardo mu yoksa 3-Bant karambol mü seçmeliyim?",
    a: "Eğer hızlı cebe sokma, dinamik masa temizleme ve renkli toplar ilginizi çekiyorsa Amerikan Pool ile başlamanızı; saf geometri, açı hesaplamaları ve zihinsel strateji arıyorsanız 3-Bant Karambol'ü öneririz. Dilerseniz ilk derste her ikisini de deneyimleyip karar verebilirsiniz."
  },
  {
    q: "Derslerde video veya lazer teknolojisi kullanılıyor mu?",
    a: "Evet! Özellikle duruş, köprü stabilitesi ve ıstaka düzlüğünü ölçmek için yüksek hızlı kamera kayıtları ve vuruş hattı lazer kılavuzları kullanılmaktadır. Bu sayede hatalarınızı kendi gözlerinizle görüp hızla düzeltirsiniz."
  }
];

export const tl = (n) => new Intl.NumberFormat("tr-TR").format(Math.round(n)) + " TL";
export const packagePrice = (lvl) => lvl.hours * HOURLY * (1 - lvl.discount);
export const subPrice = (s) => s.lessons * HOURLY * (1 - s.discount);

// Rezervasyon formundaki seçenekler (kurs kartları, abonelik ve seviye testi aynı etiketleri kullanır)
export const levelLabel = (br, l) => `${br.label} – ${l.name} (${l.hours} saat)`;
export const subLabel = (s) => `Abonelik – ${s.name}`;
export const SINGLE_LESSON = "Tek ders (1 saat)";
export const packageOptions = [
  ...Object.values(branches).flatMap((br) => br.levels.map((l) => levelLabel(br, l))),
  ...subscriptions.map(subLabel),
  SINGLE_LESSON,
];
