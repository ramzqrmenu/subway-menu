// SUBWAY (صب واي) — QR menü konsepti (v2). Gerçek zincir, resmi bağlantı yok.
// Ürün adı, açıklama ve fiyat kaynağı: Ninja teslimat menüsü (Aralık 2026). Uydurma fiyat yok.
// Telefon, adres, saat ve puan: Google Maps (26.12.2026), Riyad'da en çok yorumu olan şube.
// Logo, renk ve font: brands/subway/site/ (markanın kendi sitesinden doğrulandı). Ürün görselleri: Google Flow, referans markanın kendi ürün fotoğrafları.
// Düzen: sq/ = 600 px, sq/t/ = 320 px, hepsi aynı zemin + daire. QR menü: qr.html?b=subway (sadece Arapça)
// Ürün: [ad, fiyat, null, görsel, açıklama, kalori]
document.documentElement.dataset.hcase = "normal";
document.head.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="brands/subway/qr-fonts.css"><link rel="icon" href="brands/subway/sq/t/caesar.webp">');
document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#008938");
window.BRAND = {
  name: "صب واي",
  langs: ["ar"], defaultLang: "ar", baseLang: "ar",
  currency: { ar: "ر.س", symbol: "sar", decimals: 2 },
  colors: {"bg": "#f5f8ee", "fg": "#1d1d1b", "ink": "#1d1d1b", "muted": "#6b625a", "accent": "#008938", "accent2": "#f1f5e4", "line": "rgba(29,29,27,.1)"},
  fonts: {},
  contact: {"phone": "+966 53 920 8308", "address": {"ar": "7610 شارع الأمير مقرن، النزهة، الرياض 12472"}, "mapsUrl": "https://maps.google.com/?cid=7457323910265123181", "rating": {"score": "4.0", "count": 1914}, "hours": {"ar": [["كل الأيام", "24 ساعة"]]}},
  menu: {
    "c0": [
      ["ذي غريت سيزر", 26, null, "caesar.webp", {"ar": "شرائح الدجاج، شرائح الجبنة الأمريكية، الطماطم المجفّفة، بصل مقرمش، أوراق الجرجير، الفلفل الأخضر، صلصة سيزر"}],
      ["سبايسي ميكسيكان", 26, null, "mexican.webp", {"ar": "دجاج بيري بيري، شرائح الجبنة الأمريكية، الفلفل الأخضر، هالبينو، ذرة، دوريتوس , صلصة شيبوتل ساوثوست الشهيرة، مايونيز"}],
      ["تونا كاتش", 28, null, "tunacatch.webp", {"ar": "تونا، ذرة، أوراق الجرجير، بصل، زيتون، الفلفل الأخضر، الفلفل، صلصة البصل الحلو والخردل"}],
      ["ذي بيج سوبريم", 30, null, "supreme.webp", {"ar": "ستيك، بيبروني، شرائح الجبنة الأمريكية، الفلفل الأخضر، بصل، بصل مقرمش، ذرة، هالبينو، صلصة شيبوتل ساوثوست الشهيرة، مايونيز"}],
      ["لودد بي.ام.تي", 30, null, "loaded.webp", {"ar": "بيبروني، سلامي، صدر ديك رومي، ديك رومي مدخّن، شرائح الجبنة الأمريكية، خس، طماطم، المخلل، بصل مقرمش، مايونيز، صلصة شيبوتل ساوثوست الشهيرة"}]
    ],
    "c1": [
      ["ستيك و جبنة", 28, null, "steak.webp", null],
      ["بي ام تي", 28, null, "bmt.webp", null],
      ["صدر دجاج بانية", 28, null, "breaded.webp", null],
      ["دجاج تيكا", 26, null, "tikka.webp", null],
      ["دجاج ترياكي", 26, null, "teriyaki.webp", null],
      ["صدر ديك رومي", 26, null, "turkey.webp", null],
      ["تونة", 26, null, "tuna.webp", null]
    ],
    "c2": [
      ["شاورما صب واي", 21, null, "shaw.webp", {"ar": "اصنع ساندويتش شاورما الخاص بك"}],
      ["شاورما راب", 29, null, "wrap.webp", {"ar": "اصنع راب الشاورما الخاص بك"}]
    ],
    "c3": [
      ["عرض الويكند صب بوكس", 89, null, "box.webp", {"ar": "٤ سندويتشات شاورما 6 إنش ٢ كوكيز ٢ بطاطس كريسبيرز ٢ مشروبات غازية"}],
      ["بوكس ساندويتشات كومبو", 160, null, "platter.webp", {"ar": "بوكس ساندويتشات كومبو تختاره بنفسك"}]
    ],
    "c4": [
      ["كرسبرز", 10, null, "fries.webp", null],
      ["قطع الدجاج", 15, null, "nuggets.webp", {"ar": "6 قطع من دجاج البانيه"}],
      ["هش براون", 6, null, "hash.webp", null]
    ],
    "c5": [
      ["حبة كوكيز", 7, null, "cookie.webp", {"ar": "كوكيز مخبوزة طازجة"}]
    ]
  },
  qr: {
    theme: "clean", feedback: {}, defaultView: "list", hideCount: true,
    imgDir: "sq/", thumbDir: "sq/t/",
    cover: "cover-qr.webp", coverRatio: "1/1",
    logo: "site/logo.svg",
    title: {"ar": "صب واي"},
    subtitle: {"ar": "الصب على كيفك"},
    note: {"ar": "الأسعار كما ظهرت في تطبيق نينجا للتوصيل، ديسمبر 2026، وقد تختلف في الفروع. · العنوان والتقييم من خرائط Google لأحد فروع الرياض. · تصميم تجريبي غير رسمي · الصور مولّدة بالذكاء الاصطناعي"},
    cats: [
      {"ar": "سلسلة صب واي", "from": ["c0"], "icon": "caesar.webp"},
      {"ar": "الصب على كيفك", "from": ["c1"], "icon": "steak.webp"},
      {"ar": "الشاورما", "from": ["c2"], "icon": "shaw.webp"},
      {"ar": "البوكسات", "from": ["c3"], "icon": "box.webp"},
      {"ar": "الطلبات الجانبية", "from": ["c4"], "icon": "fries.webp"},
      {"ar": "الحلى", "from": ["c5"], "icon": "cookie.webp"}
    ]
  },
  footerNote: "Konsept çalışma — markayla resmi bağlantısı yoktur."
};
