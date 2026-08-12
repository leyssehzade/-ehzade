// ŞEHZADE Mobilya -- Uygulama Mantığı (Türkçe)

// ================================================================
// ÜRÜN VERİSİ
// ================================================================
const PRODUCTS = [
  {
    "id": "genc-takim-asli",
    "title": "ASLI Genç Odası Takımı",
    "subtitle": "Karyola, Dolap, Çalışma Masası & Şifonyer",
    "category": "Genç Odası Takımı",
    "rating": 4.9,
    "reviewsCount": 24,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/ASLI TAKIM.jpg",
    "gallery": [
      "images/urunler/ASLI TAKIM.jpg",
      "images/urunler/dolap asli.jpg",
      "images/urunler/sifonyer asli.jpg",
      "images/urunler/komodin asli.jpg",
      "images/urunler/pc asli.jpg"
    ],
    "materials": [
      "E1 Sınıfı Masif Meşe & MDF",
      "Soft-Close Menteşe & Çekmece",
      "Metal Kulp & Ayak"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "Modüler Takım",
      "height": "Standart",
      "depth": "Standart"
    },
    "weight": "210 kg",
    "description": "ASLI Genç Odası Takımı; masif meşe dokusu, ergonomik çalışma masası, geniş sürgülü dolabı ve şifonyeriyle fonksiyonel bir yaşam alanı sunar.",
    "specs": [
      {
        "label": "Paket İçeriği",
        "value": "Dolap + Çalışma Masası + Şifonyer + Komodin"
      },
      {
        "label": "Malzeme",
        "value": "E1 MDF Meşe Kaplama"
      },
      {
        "label": "Mekanizma",
        "value": "Soft-Close Frenli Sistem"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "genc-takim-atlas",
    "title": "ATLAS Genç Odası Takımı",
    "subtitle": "Modern İskandinav Genç Odası Seti",
    "category": "Genç Odası Takımı",
    "rating": 4.9,
    "reviewsCount": 31,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/ATLAS TAKIM.jpg",
    "gallery": [
      "images/urunler/ATLAS TAKIM.jpg",
      "images/urunler/dolap atlas.jpg",
      "images/urunler/sifonyer atlas.jpg",
      "images/urunler/komodin atlas.jpg",
      "images/urunler/pc atlas.jpg"
    ],
    "materials": [
      "E1 Sınıfı Masif Meşe & MDF",
      "Soft-Close Menteşe & Çekmece",
      "Metal Kulp & Ayak"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "Modüler Takım",
      "height": "Standart",
      "depth": "Standart"
    },
    "weight": "220 kg",
    "description": "ATLAS Genç Odası Takımı; geniş depolama kapasitesine sahip dolabı, ders çalışma masası ve şık komodiniyle gençlerin tüm ihtiyaçlarına cevap verir.",
    "specs": [
      {
        "label": "Paket İçeriği",
        "value": "Sürgülü Dolap + Çalışma Masası + Şifonyer + Komodin"
      },
      {
        "label": "Malzeme",
        "value": "E1 MDF Meşe Kaplama"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "genc-takim-bulut",
    "title": "BULUT Genç Odası Takımı",
    "subtitle": "Ferah ve Aydınlık Tasarımlı Genç Odası",
    "category": "Genç Odası Takımı",
    "rating": 4.8,
    "reviewsCount": 18,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/BULUT TAKIM.jpg",
    "gallery": [
      "images/urunler/BULUT TAKIM.jpg",
      "images/urunler/dolap bulut.jpg",
      "images/urunler/sifonyer bulut.jpg",
      "images/urunler/komodin bulut.jpg",
      "images/urunler/pc bulut.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Menteşe",
      "Ahşap Detaylar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "Modüler Takım",
      "height": "Standart",
      "depth": "Standart"
    },
    "weight": "195 kg",
    "description": "BULUT Genç Odası Takımı; aydınlık tonları ve yumuşak hatlarıyla küçük alanlarda bile ferah bir atmosfer yaratır.",
    "specs": [
      {
        "label": "Paket İçeriği",
        "value": "Dolap + Çalışma Masası + Şifonyer + Komodin"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "genc-takim-eylul",
    "title": "EYLÜL Genç Odası Takımı",
    "subtitle": "Zarif & Dayanıklı Genç Odası Seti",
    "category": "Genç Odası Takımı",
    "rating": 4.8,
    "reviewsCount": 22,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/EYLUL TAKIM.jpg",
    "gallery": [
      "images/urunler/EYLUL TAKIM.jpg",
      "images/urunler/dolap eylul.jpg",
      "images/urunler/sifonyer eylul.jpg",
      "images/urunler/komodin eylul.jpg",
      "images/urunler/pc eylul.jpg"
    ],
    "materials": [
      "E1 Sınıfı Masif Meşe & MDF",
      "Soft-Close Menteşe",
      "Metal Kulplar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "Modüler Takım",
      "height": "Standart",
      "depth": "Standart"
    },
    "weight": "205 kg",
    "description": "EYLÜL Genç Odası Takımı; zarif çizgileri, kaliteli MDF yapısı ve geniş dolap hacmiyle konforlu bir oda çözümü sunar.",
    "specs": [
      {
        "label": "Paket İçeriği",
        "value": "Dolap + Çalışma Masası + Şifonyer + Komodin"
      },
      {
        "label": "Malzeme",
        "value": "E1 MDF Meşe Kaplama"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "genc-takim-nefes",
    "title": "NEFES Genç Odası Takımı",
    "subtitle": "Minimalist & Ergonomik Genç Odası Takımı",
    "category": "Genç Odası Takımı",
    "rating": 4.9,
    "reviewsCount": 35,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/NEFES TAKIM.jpg",
    "gallery": [
      "images/urunler/NEFES TAKIM.jpg",
      "images/urunler/dolap nefes.jpg",
      "images/urunler/sifonyer nefes.jpg",
      "images/urunler/komodin nefes.jpg",
      "images/urunler/pc nefes.jpg"
    ],
    "materials": [
      "E1 Sınıfı Masif Meşe & MDF",
      "Soft-Close Frenli Ray",
      "Metal Ayaklar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "Modüler Takım",
      "height": "Standart",
      "depth": "Standart"
    },
    "weight": "215 kg",
    "description": "NEFES Genç Odası Takımı; minimalist modern stili, ders çalışma kolaylığı sağlayan masası ve geniş dolap içi raf düzeniyle çok satanlar arasındadır.",
    "specs": [
      {
        "label": "Paket İçeriği",
        "value": "Sürgülü Dolap + Çalışma Masası + Şifonyer + Komodin"
      },
      {
        "label": "Malzeme",
        "value": "E1 MDF Meşe Kaplama"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "genc-takim-tuna",
    "title": "TUNA Genç Odası Takımı",
    "subtitle": "Sade & Kullanışlı Genç Odası Mobilyası",
    "category": "Genç Odası Takımı",
    "rating": 4.7,
    "reviewsCount": 16,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/TUNA TAKIM.jpg",
    "gallery": [
      "images/urunler/TUNA TAKIM.jpg",
      "images/urunler/dolap tuna.jpg",
      "images/urunler/sifonyer tuna.jpg",
      "images/urunler/komodin tuna.jpg",
      "images/urunler/pc tuna.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Menteşe",
      "Metal Kulplar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "Modüler Takım",
      "height": "Standart",
      "depth": "Standart"
    },
    "weight": "200 kg",
    "description": "TUNA Genç Odası Takımı; yalın tasarımı ve işlevsel detaylarıyla genç odalarında düzenli ve dingin bir ortam sağlar.",
    "specs": [
      {
        "label": "Paket İçeriği",
        "value": "Dolap + Çalışma Masası + Şifonyer + Komodin"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "genc-takim-zeyd",
    "title": "ZEYD Genç Odası Takımı",
    "subtitle": "Sağlam İşçilikli Modern Genç Odası",
    "category": "Genç Odası Takımı",
    "rating": 4.8,
    "reviewsCount": 19,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/ZEYD TAKIM.jpg",
    "gallery": [
      "images/urunler/ZEYD TAKIM.jpg",
      "images/urunler/dolap zeyd.jpg",
      "images/urunler/sifonyer zeyd.jpg",
      "images/urunler/komodin zeyd.jpg",
      "images/urunler/pc zeyd.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Çekmece",
      "Metal Kulp"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "Modüler Takım",
      "height": "Standart",
      "depth": "Standart"
    },
    "weight": "208 kg",
    "description": "ZEYD Genç Odası Takımı; dayanıklı yapısı ve zamansız renk paletiyle genç odalarında uzun süreli kullanım sunar.",
    "specs": [
      {
        "label": "Paket İçeriği",
        "value": "Dolap + Çalışma Masası + Şifonyer + Komodin"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "genc-takim-ozlem",
    "title": "ÖZLEM Genç Odası Takımı",
    "subtitle": "Lüks İskandinav Genç Odası Seti",
    "category": "Genç Odası Takımı",
    "rating": 4.9,
    "reviewsCount": 27,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/OZLEM TAKIM.jpg",
    "gallery": [
      "images/urunler/OZLEM TAKIM.jpg",
      "images/urunler/dolap ozlem.jpg",
      "images/urunler/sifonyer ozlem.jpg",
      "images/urunler/komodin ozlem.jpg",
      "images/urunler/pc ozlem.jpg"
    ],
    "materials": [
      "E1 Sınıfı Masif Meşe & MDF",
      "Soft-Close Menteşe",
      "Metal Kulplar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "Modüler Takım",
      "height": "Standart",
      "depth": "Standart"
    },
    "weight": "212 kg",
    "description": "ÖZLEM Genç Odası Takımı; zarif ve şık dış görünümü, yüksek malzeme kalitesi ve pratik kullanım alanlarıyla mükemmel bir genç odası deneyimi sağlar.",
    "specs": [
      {
        "label": "Paket İçeriği",
        "value": "Sürgülü Dolap + Çalışma Masası + Şifonyer + Komodin"
      },
      {
        "label": "Malzeme",
        "value": "E1 MDF Meşe Kaplama"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "komodin-asli",
    "title": "ASLI Komodin",
    "subtitle": "Modern Genç Odası Komodini",
    "category": "Komodin",
    "rating": 4.8,
    "reviewsCount": 14,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/komodin asli.jpg",
    "gallery": [
      "images/urunler/komodin asli.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Çekmece",
      "Masif Ayaklar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "56 cm",
      "height": "40 cm",
      "depth": "41 cm"
    },
    "weight": "14 kg",
    "description": "ASLI komodin; 2 soft-close çekmeceli tasarımıyla genç odalarında yatak başı için şık ve kullanışlı bir alan sunar.",
    "specs": [
      {
        "label": "Çekmece",
        "value": "2 Adet Soft-Close"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "komodin-atlas",
    "title": "ATLAS Komodin",
    "subtitle": "Modern Genç Odası Komodini",
    "category": "Komodin",
    "rating": 4.9,
    "reviewsCount": 19,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/komodin atlas.jpg",
    "gallery": [
      "images/urunler/komodin atlas.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Çekmece",
      "Masif Ayaklar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "56 cm",
      "height": "40 cm",
      "depth": "41 cm"
    },
    "weight": "14 kg",
    "description": "ATLAS komodin; modern hatları ve dayanıklı gövde yapısıyla genç odası yatak başı depolama ihtiyacını pratik şekilde karşılar.",
    "specs": [
      {
        "label": "Çekmece",
        "value": "2 Adet Soft-Close"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "komodin-bulut",
    "title": "BULUT Komodin",
    "subtitle": "Modern Genç Odası Komodini",
    "category": "Komodin",
    "rating": 4.7,
    "reviewsCount": 10,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/komodin bulut.jpg",
    "gallery": [
      "images/urunler/komodin bulut.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Çekmece",
      "Masif Ayaklar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "56 cm",
      "height": "40 cm",
      "depth": "41 cm"
    },
    "weight": "14 kg",
    "description": "BULUT komodin; ferah görünümü ve yumuşak hatlarıyla genç odalarında estetik ve fonksiyonel bir ortam sağlar.",
    "specs": [
      {
        "label": "Çekmece",
        "value": "2 Adet Soft-Close"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "komodin-eylul",
    "title": "EYLÜL Komodin",
    "subtitle": "Modern Genç Odası Komodini",
    "category": "Komodin",
    "rating": 4.8,
    "reviewsCount": 12,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/komodin eylul.jpg",
    "gallery": [
      "images/urunler/komodin eylul.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Çekmece",
      "Masif Ayaklar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "56 cm",
      "height": "40 cm",
      "depth": "41 cm"
    },
    "weight": "14 kg",
    "description": "EYLÜL komodin; zarif çizgileri ve sessiz soft-close çekmeceleriyle uzun ömürlü kullanım sunar.",
    "specs": [
      {
        "label": "Çekmece",
        "value": "2 Adet Soft-Close"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "komodin-nefes",
    "title": "NEFES Komodin",
    "subtitle": "Modern Genç Odası Komodini",
    "category": "Komodin",
    "rating": 4.9,
    "reviewsCount": 16,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/komodin nefes.jpg",
    "gallery": [
      "images/urunler/komodin nefes.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Çekmece",
      "Masif Ayaklar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "56 cm",
      "height": "40 cm",
      "depth": "41 cm"
    },
    "weight": "14 kg",
    "description": "NEFES komodin; minimalist tasarımıyla genç odası dekorasyonuna mükemmel bir şekilde uyum sağlar.",
    "specs": [
      {
        "label": "Çekmece",
        "value": "2 Adet Soft-Close"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "komodin-tuna",
    "title": "TUNA Komodin",
    "subtitle": "Modern Genç Odası Komodini",
    "category": "Komodin",
    "rating": 4.7,
    "reviewsCount": 9,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/komodin tuna.jpg",
    "gallery": [
      "images/urunler/komodin tuna.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Çekmece",
      "Masif Ayaklar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "56 cm",
      "height": "40 cm",
      "depth": "41 cm"
    },
    "weight": "14 kg",
    "description": "TUNA komodin; sade ve pratik yapısıyla kişisel eşyalarınızı yatak başucunda düzenli tutar.",
    "specs": [
      {
        "label": "Çekmece",
        "value": "2 Adet Soft-Close"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "komodin-zeyd",
    "title": "ZEYD Komodin",
    "subtitle": "Modern Genç Odası Komodini",
    "category": "Komodin",
    "rating": 4.8,
    "reviewsCount": 11,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/komodin zeyd.jpg",
    "gallery": [
      "images/urunler/komodin zeyd.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Çekmece",
      "Masif Ayaklar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "56 cm",
      "height": "40 cm",
      "depth": "41 cm"
    },
    "weight": "14 kg",
    "description": "ZEYD komodin; kaliteli malzeme yapısı ve sağlam işçiliğiyle genç odası mobilyalarının tamamlayıcı parçasıdır.",
    "specs": [
      {
        "label": "Çekmece",
        "value": "2 Adet Soft-Close"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "komodin-ozlem",
    "title": "ÖZLEM Komodin",
    "subtitle": "Modern Genç Odası Komodini",
    "category": "Komodin",
    "rating": 4.9,
    "reviewsCount": 15,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/komodin ozlem.jpg",
    "gallery": [
      "images/urunler/komodin ozlem.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Çekmece",
      "Masif Ayaklar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "56 cm",
      "height": "40 cm",
      "depth": "41 cm"
    },
    "weight": "14 kg",
    "description": "ÖZLEM komodin; şık çizgileri ve kullanışlı çekmeceleriyle genç odası düzenine konfor katar.",
    "specs": [
      {
        "label": "Çekmece",
        "value": "2 Adet Soft-Close"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "sifonyer-asli",
    "title": "ASLI Şifonyer",
    "subtitle": "Modern Genç Odası Şifonyeri",
    "category": "Şifonyer",
    "rating": 4.8,
    "reviewsCount": 12,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/sifonyer asli.jpg",
    "gallery": [
      "images/urunler/sifonyer asli.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Çekmece Sistemi",
      "Metal Kulplar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "120 cm",
      "height": "80 cm",
      "depth": "43 cm"
    },
    "weight": "52 kg",
    "description": "ASLI serisi şifonyer; modern genç odası tasarımına uygun sade çizgileri ve geniş depolama alanıyla öne çıkar. Soft-close çekmeceler günlük kullanımda konfor sağlar.",
    "specs": [
      {
        "label": "Çekmece",
        "value": "5 Adet Soft-Close Çekmece"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "sifonyer-atlas",
    "title": "ATLAS Şifonyer",
    "subtitle": "Modern Genç Odası Şifonyeri",
    "category": "Şifonyer",
    "rating": 4.9,
    "reviewsCount": 18,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/sifonyer atlas.jpg",
    "gallery": [
      "images/urunler/sifonyer atlas.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Çekmece Sistemi",
      "Metal Kulplar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "90 cm",
      "height": "85 cm",
      "depth": "41 cm"
    },
    "weight": "55 kg",
    "description": "ATLAS şifonyer; şık gövde tasarımı ve geniş çekmece kapasitesiyle genç odalarına hem estetik hem pratik bir depolama çözümü sunar.",
    "specs": [
      {
        "label": "Çekmece",
        "value": "5 Adet Soft-Close Çekmece"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "sifonyer-bulut",
    "title": "BULUT Şifonyer",
    "subtitle": "Modern Genç Odası Şifonyeri",
    "category": "Şifonyer",
    "rating": 4.7,
    "reviewsCount": 9,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/sifonyer bulut.jpg",
    "gallery": [
      "images/urunler/sifonyer bulut.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Çekmece Sistemi",
      "Metal Kulplar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "120 cm",
      "height": "80 cm",
      "depth": "43 cm"
    },
    "weight": "47 kg",
    "description": "BULUT şifonyer; yumuşak hatları ve ferah görünümüyle genç odalarına aydınlık bir görünüm kazandırır.",
    "specs": [
      {
        "label": "Çekmece",
        "value": "4 Adet Soft-Close Çekmece"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "sifonyer-eylul",
    "title": "EYLÜL Şifonyer",
    "subtitle": "Modern Genç Odası Şifonyeri",
    "category": "Şifonyer",
    "rating": 4.8,
    "reviewsCount": 14,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/sifonyer eylul.jpg",
    "gallery": [
      "images/urunler/sifonyer eylul.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Çekmece Sistemi",
      "Metal Kulplar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "120 cm",
      "height": "80 cm",
      "depth": "43 cm"
    },
    "weight": "50 kg",
    "description": "EYLÜL şifonyer; zarif tasarımı ve sağlam yapısıyla genç odalarına yıllarca eşlik edecek güçlü bir depolama ünitesidir.",
    "specs": [
      {
        "label": "Çekmece",
        "value": "5 Adet Soft-Close Çekmece"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "sifonyer-nefes",
    "title": "NEFES Şifonyer",
    "subtitle": "Modern Genç Odası Şifonyeri",
    "category": "Şifonyer",
    "rating": 4.9,
    "reviewsCount": 21,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/sifonyer nefes.jpg",
    "gallery": [
      "images/urunler/sifonyer nefes.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Çekmece Sistemi",
      "Metal Kulplar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "90 cm",
      "height": "85 cm",
      "depth": "41 cm"
    },
    "weight": "53 kg",
    "description": "NEFES şifonyer; minimalist çizgileri ve büyük hacimli çekmecesiyle genç odası düzenini kolaylaştırır.",
    "specs": [
      {
        "label": "Çekmece",
        "value": "5 Adet Soft-Close Çekmece"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "sifonyer-tuna",
    "title": "TUNA Şifonyer",
    "subtitle": "Modern Genç Odası Şifonyeri",
    "category": "Şifonyer",
    "rating": 4.7,
    "reviewsCount": 8,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/sifonyer tuna.jpg",
    "gallery": [
      "images/urunler/sifonyer tuna.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Çekmece Sistemi",
      "Metal Kulplar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "120 cm",
      "height": "80 cm",
      "depth": "43 cm"
    },
    "weight": "49 kg",
    "description": "TUNA şifonyer; temiz hatları ve kullanışlı çekmece organizasyonuyla ferah genç odası alanları için tasarlanmıştır.",
    "specs": [
      {
        "label": "Çekmece",
        "value": "5 Adet Soft-Close Çekmece"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "sifonyer-zeyd",
    "title": "ZEYD Şifonyer",
    "subtitle": "Modern Genç Odası Şifonyeri",
    "category": "Şifonyer",
    "rating": 4.8,
    "reviewsCount": 11,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/sifonyer zeyd.jpg",
    "gallery": [
      "images/urunler/sifonyer zeyd.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Çekmece Sistemi",
      "Metal Kulplar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "120 cm",
      "height": "80 cm",
      "depth": "43 cm"
    },
    "weight": "51 kg",
    "description": "ZEYD şifonyer; sağlam MDF yapısı ve dayanıklı metal kulplarıyla yıllarca kullanıma uygun pratik bir depolama ünitesidir.",
    "specs": [
      {
        "label": "Çekmece",
        "value": "5 Adet Soft-Close Çekmece"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "sifonyer-ozlem",
    "title": "ÖZLEM Şifonyer",
    "subtitle": "Modern Genç Odası Şifonyeri",
    "category": "Şifonyer",
    "rating": 4.9,
    "reviewsCount": 16,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/sifonyer ozlem.jpg",
    "gallery": [
      "images/urunler/sifonyer ozlem.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Soft-Close Çekmece Sistemi",
      "Metal Kulplar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "120 cm",
      "height": "80 cm",
      "depth": "43 cm"
    },
    "weight": "52 kg",
    "description": "ÖZLEM şifonyer; şık görünümü ve geniş iç hacmiyle genç odalarında hem düzen hem de estetik sağlar.",
    "specs": [
      {
        "label": "Çekmece",
        "value": "5 Adet Soft-Close Çekmece"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "pc-asli",
    "title": "ASLI Çalışma Masası",
    "subtitle": "Genç Odası İçin Modern Çalışma Masası",
    "category": "Çalışma Masası",
    "rating": 4.8,
    "reviewsCount": 11,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/pc asli.jpg",
    "gallery": [
      "images/urunler/pc asli.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Meşe Kaplama Tabla",
      "Metal Ayaklar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "100 cm",
      "height": "170 cm",
      "depth": "60 cm"
    },
    "weight": "24 kg",
    "description": "ASLI çalışma masası; geniş çalışma yüzeyi ve temiz çizgileriyle genç odalarına hem işlevsel hem şık bir çalışma alanı kazandırır.",
    "specs": [
      {
        "label": "Tabla",
        "value": "E1 MDF Meşe Kaplama"
      },
      {
        "label": "Ayak",
        "value": "Toz Boyalı Metal"
      },
      {
        "label": "Ek Özellik",
        "value": "Kablo Yönetim Deliği"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "pc-atlas",
    "title": "ATLAS Çalışma Masası",
    "subtitle": "Genç Odası İçin Modern Çalışma Masası",
    "category": "Çalışma Masası",
    "rating": 4.9,
    "reviewsCount": 17,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/pc atlas.jpg",
    "gallery": [
      "images/urunler/pc atlas.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Meşe Kaplama Tabla",
      "Metal Ayaklar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "100 cm",
      "height": "170 cm",
      "depth": "60 cm"
    },
    "weight": "26 kg",
    "description": "ATLAS çalışma masası; ergonomik yüksekliği ve geniş tabla alanıyla uzun ders ve çalışma seanslarında konfor sağlar.",
    "specs": [
      {
        "label": "Tabla",
        "value": "E1 MDF Meşe Kaplama"
      },
      {
        "label": "Ayak",
        "value": "Toz Boyalı Metal"
      },
      {
        "label": "Ek Özellik",
        "value": "Yan Raf + Kablo Deliği"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "pc-bulut",
    "title": "BULUT Çalışma Masası",
    "subtitle": "Genç Odası İçin Modern Çalışma Masası",
    "category": "Çalışma Masası",
    "rating": 4.7,
    "reviewsCount": 8,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/pc bulut.jpg",
    "gallery": [
      "images/urunler/pc bulut.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Meşe Kaplama Tabla",
      "Metal Ayaklar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "100 cm",
      "height": "170 cm",
      "depth": "60 cm"
    },
    "weight": "22 kg",
    "description": "BULUT çalışma masası; sade tasarımı ve ferah görünümüyle küçük genç odaları için ideal kompakt bir çalışma alanı sunar.",
    "specs": [
      {
        "label": "Tabla",
        "value": "E1 MDF Meşe Kaplama"
      },
      {
        "label": "Ayak",
        "value": "Toz Boyalı Metal"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "pc-eylul",
    "title": "EYLÜL Çalışma Masası",
    "subtitle": "Genç Odası İçin Modern Çalışma Masası",
    "category": "Çalışma Masası",
    "rating": 4.8,
    "reviewsCount": 13,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/pc eylul.jpg",
    "gallery": [
      "images/urunler/pc eylul.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Meşe Kaplama Tabla",
      "Metal Ayaklar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "100 cm",
      "height": "170 cm",
      "depth": "60 cm"
    },
    "weight": "23 kg",
    "description": "EYLÜL çalışma masası; zarif hatları ve dayanıklı yapısıyla genç odalarında uzun yıllar verimli çalışma ortamı sunar.",
    "specs": [
      {
        "label": "Tabla",
        "value": "E1 MDF Meşe Kaplama"
      },
      {
        "label": "Ayak",
        "value": "Toz Boyalı Metal"
      },
      {
        "label": "Ek Özellik",
        "value": "Kablo Yönetim Deliği"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "pc-nefes",
    "title": "NEFES Çalışma Masası",
    "subtitle": "Genç Odası İçin Modern Çalışma Masası",
    "category": "Çalışma Masası",
    "rating": 4.9,
    "reviewsCount": 20,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/pc nefes.jpg",
    "gallery": [
      "images/urunler/pc nefes.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Meşe Kaplama Tabla",
      "Metal Ayaklar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "100 cm",
      "height": "170 cm",
      "depth": "60 cm"
    },
    "weight": "25 kg",
    "description": "NEFES çalışma masası; minimalist tasarımı ve geniş tabla yüzeyiyle bilgisayarlı çalışma ve ders çalışma için ideal ergonomik alan yaratır.",
    "specs": [
      {
        "label": "Tabla",
        "value": "E1 MDF Meşe Kaplama"
      },
      {
        "label": "Ayak",
        "value": "Toz Boyalı Metal"
      },
      {
        "label": "Ek Özellik",
        "value": "Yan Kitaplık + Kablo Deliği"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "pc-tuna",
    "title": "TUNA Çalışma Masası",
    "subtitle": "Genç Odası İçin Modern Çalışma Masası",
    "category": "Çalışma Masası",
    "rating": 4.7,
    "reviewsCount": 9,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/pc tuna.jpg",
    "gallery": [
      "images/urunler/pc tuna.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Meşe Kaplama Tabla",
      "Metal Ayaklar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "100 cm",
      "height": "170 cm",
      "depth": "60 cm"
    },
    "weight": "22 kg",
    "description": "TUNA çalışma masası; sade ve işlevsel yapısıyla genç odalarında düzenli bir çalışma köşesi oluşturur.",
    "specs": [
      {
        "label": "Tabla",
        "value": "E1 MDF Meşe Kaplama"
      },
      {
        "label": "Ayak",
        "value": "Toz Boyalı Metal"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "pc-zeyd",
    "title": "ZEYD Çalışma Masası",
    "subtitle": "Genç Odası İçin Modern Çalışma Masası",
    "category": "Çalışma Masası",
    "rating": 4.8,
    "reviewsCount": 12,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/pc zeyd.jpg",
    "gallery": [
      "images/urunler/pc zeyd.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Meşe Kaplama Tabla",
      "Metal Ayaklar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "100 cm",
      "height": "170 cm",
      "depth": "60 cm"
    },
    "weight": "24 kg",
    "description": "ZEYD çalışma masası; kaliteli MDF yapısı ve modern metal ayaklarıyla sağlam ve uzun ömürlü bir çalışma ortamı sağlar.",
    "specs": [
      {
        "label": "Tabla",
        "value": "E1 MDF Meşe Kaplama"
      },
      {
        "label": "Ayak",
        "value": "Toz Boyalı Metal"
      },
      {
        "label": "Ek Özellik",
        "value": "Kablo Yönetim Deliği"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "pc-ozlem",
    "title": "ÖZLEM Çalışma Masası",
    "subtitle": "Genç Odası İçin Modern Çalışma Masası",
    "category": "Çalışma Masası",
    "rating": 4.9,
    "reviewsCount": 15,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/pc ozlem.jpg",
    "gallery": [
      "images/urunler/pc ozlem.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Meşe Kaplama Tabla",
      "Metal Ayaklar"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "100 cm",
      "height": "170 cm",
      "depth": "60 cm"
    },
    "weight": "25 kg",
    "description": "ÖZLEM çalışma masası; şık görünümü ve çok bölümlü organizasyon alanlarıyla genç odalarında hem düzen hem verimlilik sağlar.",
    "specs": [
      {
        "label": "Tabla",
        "value": "E1 MDF Meşe Kaplama"
      },
      {
        "label": "Ayak",
        "value": "Toz Boyalı Metal"
      },
      {
        "label": "Ek Özellik",
        "value": "Yan Raf + Kablo Deliği"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "dolap-asli",
    "title": "ASLI Dolap",
    "subtitle": "Sürgülü Kapaklı Genç Odası Dolabı",
    "category": "Dolap",
    "rating": 4.9,
    "reviewsCount": 15,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/dolap asli.jpg",
    "gallery": [
      "images/urunler/dolap asli.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Sürgülü Kapak Sistemi",
      "Soft-Close Menteşe"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "154 cm",
      "height": "217 cm",
      "depth": "57 cm"
    },
    "weight": "120 kg",
    "description": "ASLI dolap; geniş iç hacmi ve sürgülü kapak sistemiyle genç odalarına maksimum depolama alanı sunar. Askılık, raf ve çekmece bölümleriyle organizasyonu kolaylaştırır.",
    "specs": [
      {
        "label": "Kapak Sistemi",
        "value": "Sürgülü (Ray Mekanizmalı)"
      },
      {
        "label": "İç Düzenleme",
        "value": "Askılık + Raf + Çekmece Bölümü"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "dolap-atlas",
    "title": "ATLAS Dolap",
    "subtitle": "Sürgülü Kapaklı Genç Odası Dolabı",
    "category": "Dolap",
    "rating": 4.9,
    "reviewsCount": 22,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/dolap atlas.jpg",
    "gallery": [
      "images/urunler/dolap atlas.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Sürgülü Kapak Sistemi",
      "Soft-Close Menteşe"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "155 cm",
      "height": "215 cm",
      "depth": "58 cm"
    },
    "weight": "125 kg",
    "description": "ATLAS dolap; modern çizgileri ve geniş iç hacmiyle genç odalarına hem estetik hem fonksiyonel bir çözüm sunar.",
    "specs": [
      {
        "label": "Kapak Sistemi",
        "value": "Sürgülü (Ray Mekanizmalı)"
      },
      {
        "label": "İç Düzenleme",
        "value": "Askılık + Raf + Çekmece Bölümü"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "dolap-bulut",
    "title": "BULUT Dolap",
    "subtitle": "Sürgülü Kapaklı Genç Odası Dolabı",
    "category": "Dolap",
    "rating": 4.8,
    "reviewsCount": 11,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/dolap bulut.jpg",
    "gallery": [
      "images/urunler/dolap bulut.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Sürgülü Kapak Sistemi",
      "Soft-Close Menteşe"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "115 cm",
      "height": "217 cm",
      "depth": "55 cm"
    },
    "weight": "115 kg",
    "description": "BULUT dolap; ferah iç hacmi ve akıllı raf organizasyonuyla genç odalarını düzenli tutar.",
    "specs": [
      {
        "label": "Kapak Sistemi",
        "value": "Sürgülü (Ray Mekanizmalı)"
      },
      {
        "label": "İç Düzenleme",
        "value": "Askılık + Raf Bölümü"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "dolap-eylul",
    "title": "EYLÜL Dolap",
    "subtitle": "Sürgülü Kapaklı Genç Odası Dolabı",
    "category": "Dolap",
    "rating": 4.8,
    "reviewsCount": 13,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/dolap eylul.jpg",
    "gallery": [
      "images/urunler/dolap eylul.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Sürgülü Kapak Sistemi",
      "Soft-Close Menteşe"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "115 cm",
      "height": "217 cm",
      "depth": "55 cm"
    },
    "weight": "118 kg",
    "description": "EYLÜL dolap; zarif tasarımı ve dayanıklı yapısıyla genç odalarına uzun soluklu depolama çözümü sunar.",
    "specs": [
      {
        "label": "Kapak Sistemi",
        "value": "Sürgülü (Ray Mekanizmalı)"
      },
      {
        "label": "İç Düzenleme",
        "value": "Askılık + Raf + Çekmece Bölümü"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "dolap-nefes",
    "title": "NEFES Dolap",
    "subtitle": "Sürgülü Kapaklı Genç Odası Dolabı",
    "category": "Dolap",
    "rating": 4.9,
    "reviewsCount": 19,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/dolap nefes.jpg",
    "gallery": [
      "images/urunler/dolap nefes.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Sürgülü Kapak Sistemi",
      "Soft-Close Menteşe"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "155 cm",
      "height": "215 cm",
      "depth": "58 cm"
    },
    "weight": "122 kg",
    "description": "NEFES dolap; minimalist dış görünümünün arkasında maksimum depolama kapasitesi sunan akıllı iç organizasyonuyla öne çıkar.",
    "specs": [
      {
        "label": "Kapak Sistemi",
        "value": "Sürgülü (Ray Mekanizmalı)"
      },
      {
        "label": "İç Düzenleme",
        "value": "Askılık + Raf + Çekmece Bölümü"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "dolap-tuna",
    "title": "TUNA Dolap",
    "subtitle": "Sürgülü Kapaklı Genç Odası Dolabı",
    "category": "Dolap",
    "rating": 4.7,
    "reviewsCount": 9,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/dolap tuna.jpg",
    "gallery": [
      "images/urunler/dolap tuna.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Sürgülü Kapak Sistemi",
      "Soft-Close Menteşe"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "153 cm",
      "height": "217 cm",
      "depth": "55 cm"
    },
    "weight": "116 kg",
    "description": "TUNA dolap; temiz çizgileri ve geniş askılık bölümüyle genç odalarında pratik kıyafet organizasyonu sağlar.",
    "specs": [
      {
        "label": "Kapak Sistemi",
        "value": "Sürgülü (Ray Mekanizmalı)"
      },
      {
        "label": "İç Düzenleme",
        "value": "Askılık + Raf Bölümü"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "dolap-zeyd",
    "title": "ZEYD Dolap",
    "subtitle": "Sürgülü Kapaklı Genç Odası Dolabı",
    "category": "Dolap",
    "rating": 4.8,
    "reviewsCount": 10,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/dolap zeyd.jpg",
    "gallery": [
      "images/urunler/dolap zeyd.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Sürgülü Kapak Sistemi",
      "Soft-Close Menteşe"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "115 cm",
      "height": "217 cm",
      "depth": "55 cm"
    },
    "weight": "119 kg",
    "description": "ZEYD dolap; kaliteli MDF yapısı ve akıllı iç organizasyon sistemiyle genç odası ihtiyaçlarını eksiksiz karşılar.",
    "specs": [
      {
        "label": "Kapak Sistemi",
        "value": "Sürgülü (Ray Mekanizmalı)"
      },
      {
        "label": "İç Düzenleme",
        "value": "Askılık + Raf + Çekmece Bölümü"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "dolap-ozlem",
    "title": "ÖZLEM Dolap",
    "subtitle": "Sürgülü Kapaklı Genç Odası Dolabı",
    "category": "Dolap",
    "rating": 4.9,
    "reviewsCount": 17,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/dolap ozlem.jpg",
    "gallery": [
      "images/urunler/dolap ozlem.jpg"
    ],
    "materials": [
      "E1 Sınıfı MDF",
      "Sürgülü Kapak Sistemi",
      "Soft-Close Menteşe"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "115 cm",
      "height": "217 cm",
      "depth": "55 cm"
    },
    "weight": "121 kg",
    "description": "ÖZLEM dolap; zarif dış tasarımı ve çok bölümlü iç yapısıyla genç odalarında hem düzen hem şıklık sunar.",
    "specs": [
      {
        "label": "Kapak Sistemi",
        "value": "Sürgülü (Ray Mekanizmalı)"
      },
      {
        "label": "İç Düzenleme",
        "value": "Askılık + Raf + Çekmece Bölümü"
      },
      {
        "label": "Malzeme",
        "value": "E1 Sınıfı MDF"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "yemek-sandalye-asil",
    "title": "ASİL Sandalye",
    "subtitle": "Yemek Odası Sandalyesi",
    "category": "Sandalyeler",
    "rating": 4.9,
    "reviewsCount": 15,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/asil sandalye.jpg",
    "gallery": [
      "images/urunler/asil sandalye.jpg"
    ],
    "materials": [
      "Masif Ahşap İskelet",
      "Döşemeli Kumaş",
      "Konforlu Sünger Oturum"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "46 cm",
      "height": "95 cm",
      "depth": "54 cm"
    },
    "weight": "8 kg",
    "description": "ASİL sandalye; masif ahşap iskeleti ve şık döşemesiyle yemek odanıza konfor ve zarafet katar.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Ahşap + Döşemeli Kumaş"
      },
      {
        "label": "Oturum Yüksekliği",
        "value": "47 cm"
      },
      {
        "label": "Garanti",
        "value": "2 Yıl"
      }
    ]
  },
  {
    "id": "yemek-sandalye-begonya",
    "title": "BEGONYA Sandalye",
    "subtitle": "Yemek Odası Sandalyesi",
    "category": "Sandalyeler",
    "rating": 4.8,
    "reviewsCount": 11,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/BEGONYA sandalye.jpg",
    "gallery": [
      "images/urunler/BEGONYA sandalye.jpg"
    ],
    "materials": [
      "Masif Ahşap İskelet",
      "Döşemeli Kumaş",
      "Konforlu Sünger Oturum"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "46 cm",
      "height": "96 cm",
      "depth": "54 cm"
    },
    "weight": "8 kg",
    "description": "BEGONYA sandalye; yumuşak döşemesi ve zarif hatlarıyla yemek alanlarınıza davetkâr bir dokunuş kazandırır.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Ahşap + Döşemeli Kumaş"
      },
      {
        "label": "Oturum Yüksekliği",
        "value": "47 cm"
      },
      {
        "label": "Garanti",
        "value": "2 Yıl"
      }
    ]
  },
  {
    "id": "yemek-sandalye-han",
    "title": "HAN Sandalye",
    "subtitle": "Yemek Odası Sandalyesi",
    "category": "Sandalyeler",
    "rating": 4.9,
    "reviewsCount": 19,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/han sandalye.jpg",
    "gallery": [
      "images/urunler/han sandalye.jpg"
    ],
    "materials": [
      "Masif Ahşap İskelet",
      "Döşemeli Kumaş",
      "Konforlu Sünger Oturum"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "45 cm",
      "height": "94 cm",
      "depth": "52 cm"
    },
    "weight": "7 kg",
    "description": "HAN sandalye; sade ve zamansız tasarımıyla her yemek odasına uyum sağlayan güvenilir bir parçadır.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Ahşap + Döşemeli Kumaş"
      },
      {
        "label": "Oturum Yüksekliği",
        "value": "46 cm"
      },
      {
        "label": "Garanti",
        "value": "2 Yıl"
      }
    ]
  },
  {
    "id": "yemek-sandalye-lumi",
    "title": "LUMİ Sandalye",
    "subtitle": "Yemek Odası Sandalyesi",
    "category": "Sandalyeler",
    "rating": 4.8,
    "reviewsCount": 9,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/LUMI sandalye.jpg",
    "gallery": [
      "images/urunler/LUMI sandalye.jpg"
    ],
    "materials": [
      "Masif Ahşap İskelet",
      "Döşemeli Kumaş",
      "Konforlu Sünger Oturum"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "46 cm",
      "height": "95 cm",
      "depth": "53 cm"
    },
    "weight": "8 kg",
    "description": "LUMİ sandalye; hafif yapısı ve modern çizgileriyle hem oturma odalarına hem yemek masalarına yakışır.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Ahşap + Döşemeli Kumaş"
      },
      {
        "label": "Oturum Yüksekliği",
        "value": "47 cm"
      },
      {
        "label": "Garanti",
        "value": "2 Yıl"
      }
    ]
  },
  {
    "id": "yemek-sandalye-milas",
    "title": "MİLAS Sandalye",
    "subtitle": "Yemek Odası Sandalyesi",
    "category": "Sandalyeler",
    "rating": 4.9,
    "reviewsCount": 14,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/MILAS sandalye.jpg",
    "gallery": [
      "images/urunler/MILAS sandalye.jpg"
    ],
    "materials": [
      "Masif Ahşap İskelet",
      "Döşemeli Kumaş",
      "Konforlu Sünger Oturum"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "47 cm",
      "height": "96 cm",
      "depth": "54 cm"
    },
    "weight": "8 kg",
    "description": "MİLAS sandalye; şık kumaş döşemesi ve dayanıklı iskeletiyle uzun yıllar boyunca konfor sunar.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Ahşap + Döşemeli Kumaş"
      },
      {
        "label": "Oturum Yüksekliği",
        "value": "47 cm"
      },
      {
        "label": "Garanti",
        "value": "2 Yıl"
      }
    ]
  },
  {
    "id": "yemek-sandalye-naturel",
    "title": "NATUREL Sandalye",
    "subtitle": "Yemek Odası Sandalyesi",
    "category": "Sandalyeler",
    "rating": 4.8,
    "reviewsCount": 21,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/NATUREL SANDALYE.jpg",
    "gallery": [
      "images/urunler/NATUREL SANDALYE.jpg"
    ],
    "materials": [
      "Masif Ahşap İskelet",
      "Döşemeli Kumaş",
      "Konforlu Sünger Oturum"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "46 cm",
      "height": "95 cm",
      "depth": "54 cm"
    },
    "weight": "8 kg",
    "description": "NATUREL sandalye; doğal ahşap dokusu ve yumuşak oturumuyla sıcak ve davetkâr bir atmosfer yaratır.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Ahşap + Döşemeli Kumaş"
      },
      {
        "label": "Oturum Yüksekliği",
        "value": "47 cm"
      },
      {
        "label": "Garanti",
        "value": "2 Yıl"
      }
    ]
  },
  {
    "id": "yemek-sandalye-neva",
    "title": "NEVA Sandalye",
    "subtitle": "Yemek Odası Sandalyesi",
    "category": "Sandalyeler",
    "rating": 4.7,
    "reviewsCount": 8,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/neva sandalye.jpg",
    "gallery": [
      "images/urunler/neva sandalye.jpg"
    ],
    "materials": [
      "Masif Ahşap İskelet",
      "Döşemeli Kumaş",
      "Konforlu Sünger Oturum"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "45 cm",
      "height": "94 cm",
      "depth": "52 cm"
    },
    "weight": "7 kg",
    "description": "NEVA sandalye; zarif silueti ve rahat oturumuyla yemek masanızın tamamlayıcısı olacak.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Ahşap + Döşemeli Kumaş"
      },
      {
        "label": "Oturum Yüksekliği",
        "value": "46 cm"
      },
      {
        "label": "Garanti",
        "value": "2 Yıl"
      }
    ]
  },
  {
    "id": "yemek-sandalye-rana",
    "title": "RANA Sandalye",
    "subtitle": "Yemek Odası Sandalyesi",
    "category": "Sandalyeler",
    "rating": 4.8,
    "reviewsCount": 12,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/rana sandalye.jpg",
    "gallery": [
      "images/urunler/rana sandalye.jpg"
    ],
    "materials": [
      "Masif Ahşap İskelet",
      "Döşemeli Kumaş",
      "Konforlu Sünger Oturum"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "46 cm",
      "height": "96 cm",
      "depth": "53 cm"
    },
    "weight": "8 kg",
    "description": "RANA sandalye; modern hatları ve konforlu döşemesiyle yemek odanıza ferah bir şıklık katar.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Ahşap + Döşemeli Kumaş"
      },
      {
        "label": "Oturum Yüksekliği",
        "value": "47 cm"
      },
      {
        "label": "Garanti",
        "value": "2 Yıl"
      }
    ]
  },
  {
    "id": "yemek-sandalye-viona",
    "title": "VİONA Sandalye",
    "subtitle": "Yemek Odası Sandalyesi",
    "category": "Sandalyeler",
    "rating": 4.9,
    "reviewsCount": 17,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/viona sandalye.jpg",
    "gallery": [
      "images/urunler/viona sandalye.jpg"
    ],
    "materials": [
      "Masif Ahşap İskelet",
      "Döşemeli Kumaş",
      "Konforlu Sünger Oturum"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "46 cm",
      "height": "95 cm",
      "depth": "54 cm"
    },
    "weight": "8 kg",
    "description": "VİONA sandalye; özenli işçiliği ve zarif kumaşıyla misafirlerinizi ağırlarken şıklığı ön plana çıkarır.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Ahşap + Döşemeli Kumaş"
      },
      {
        "label": "Oturum Yüksekliği",
        "value": "47 cm"
      },
      {
        "label": "Garanti",
        "value": "2 Yıl"
      }
    ]
  },
  {
    "id": "yemek-masasi-asil",
    "title": "ASİL Yemek Masası",
    "subtitle": "Yemek Odası Masası",
    "category": "Yemek Masaları",
    "rating": 4.9,
    "reviewsCount": 22,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/asil masa 1.jpg",
    "gallery": [
      "images/urunler/asil masa 1.jpg",
      "images/urunler/asil masa 2.jpg",
      "images/urunler/asil masa 3.jpg"
    ],
    "materials": [
      "Masif Meşe",
      "Ahşap Ayak",
      "Koruyucu Cila Katmanı"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "180 cm",
      "height": "76 cm",
      "depth": "95 cm"
    },
    "weight": "48 kg",
    "description": "ASİL yemek masası; masif meşe dokusu ve geniş oturma alanıyla aile yemeklerinize zamansız bir şıklık katar.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Meşe"
      },
      {
        "label": "Kapasite",
        "value": "6-8 Kişilik"
      },
      {
        "label": "Yüzey",
        "value": "Koruyucu Cila Katmanı"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "yemek-masasi-begonya",
    "title": "BEGONYA Yemek Masası",
    "subtitle": "Yemek Odası Masası",
    "category": "Yemek Masaları",
    "rating": 4.8,
    "reviewsCount": 16,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/begonya masa 1.jpg",
    "gallery": [
      "images/urunler/begonya masa 1.jpg",
      "images/urunler/begonya masa 2.jpg",
      "images/urunler/begonya masa 3.jpg"
    ],
    "materials": [
      "Masif Meşe",
      "Ahşap Ayak",
      "Koruyucu Cila Katmanı"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "170 cm",
      "height": "76 cm",
      "depth": "90 cm"
    },
    "weight": "44 kg",
    "description": "BEGONYA yemek masası; zarif oranları ve doğal ahşap dokusuyla yemek odanıza sıcak bir atmosfer kazandırır.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Meşe"
      },
      {
        "label": "Kapasite",
        "value": "6 Kişilik"
      },
      {
        "label": "Yüzey",
        "value": "Koruyucu Cila Katmanı"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "yemek-masasi-han",
    "title": "HAN Yemek Masası",
    "subtitle": "Yemek Odası Masası",
    "category": "Yemek Masaları",
    "rating": 4.9,
    "reviewsCount": 28,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/han masa 1.jpg",
    "gallery": [
      "images/urunler/han masa 1.jpg",
      "images/urunler/han masa 2.jpg",
      "images/urunler/han masa 3.jpg"
    ],
    "materials": [
      "Masif Meşe",
      "Ahşap Ayak",
      "Koruyucu Cila Katmanı"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "180 cm",
      "height": "76 cm",
      "depth": "95 cm"
    },
    "weight": "50 kg",
    "description": "HAN yemek masası; sağlam masif gövdesi ve sade çizgileriyle kalabalık sofralar için ideal bir seçimdir.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Meşe"
      },
      {
        "label": "Kapasite",
        "value": "6-8 Kişilik"
      },
      {
        "label": "Yüzey",
        "value": "Koruyucu Cila Katmanı"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "yemek-masasi-lumi",
    "title": "LUMİ Yemek Masası",
    "subtitle": "Yemek Odası Masası",
    "category": "Yemek Masaları",
    "rating": 4.8,
    "reviewsCount": 13,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/lumi masa 1.jpg",
    "gallery": [
      "images/urunler/lumi masa 1.jpg",
      "images/urunler/lumi masa 2.jpg",
      "images/urunler/lumi masa 3.jpg"
    ],
    "materials": [
      "Masif Meşe",
      "Ahşap Ayak",
      "Koruyucu Cila Katmanı"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "175 cm",
      "height": "76 cm",
      "depth": "92 cm"
    },
    "weight": "46 kg",
    "description": "LUMİ yemek masası; modern silueti ve ferah yüzeyiyle davet sofralarınızın yıldızı olacak.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Meşe"
      },
      {
        "label": "Kapasite",
        "value": "6 Kişilik"
      },
      {
        "label": "Yüzey",
        "value": "Koruyucu Cila Katmanı"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "yemek-masasi-milas",
    "title": "MİLAS Yemek Masası",
    "subtitle": "Yemek Odası Masası",
    "category": "Yemek Masaları",
    "rating": 4.9,
    "reviewsCount": 19,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/milas masa 1.jpg",
    "gallery": [
      "images/urunler/milas masa 1.jpg",
      "images/urunler/milas masa 2.jpg",
      "images/urunler/milas masa 3.jpg"
    ],
    "materials": [
      "Masif Meşe",
      "Ahşap Ayak",
      "Koruyucu Cila Katmanı"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "190 cm",
      "height": "76 cm",
      "depth": "100 cm"
    },
    "weight": "55 kg",
    "description": "MİLAS yemek masası; geniş yüzeyi ve özenli işçiliğiyle büyük aileleri ve misafirlerinizi ağırlayacak şekilde tasarlandı.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Meşe"
      },
      {
        "label": "Kapasite",
        "value": "8 Kişilik"
      },
      {
        "label": "Yüzey",
        "value": "Koruyucu Cila Katmanı"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "yemek-masasi-naturel",
    "title": "NATUREL Yemek Masası",
    "subtitle": "Yemek Odası Masası",
    "category": "Yemek Masaları",
    "rating": 4.8,
    "reviewsCount": 31,
    "isNew": true,
    "isBestseller": true,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/naturel masa 1.jpg",
    "gallery": [
      "images/urunler/naturel masa 1.jpg",
      "images/urunler/naturel masa 2.jpg",
      "images/urunler/naturel masa 3.jpg"
    ],
    "materials": [
      "Masif Meşe",
      "Ahşap Ayak",
      "Koruyucu Cila Katmanı"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "180 cm",
      "height": "76 cm",
      "depth": "95 cm"
    },
    "weight": "49 kg",
    "description": "NATUREL yemek masası; doğal ahşap dokusu ve pürüzsüz yüzeyiyle rustik ve modern stillere eşit şekilde uyum sağlar.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Meşe"
      },
      {
        "label": "Kapasite",
        "value": "6-8 Kişilik"
      },
      {
        "label": "Yüzey",
        "value": "Koruyucu Cila Katmanı"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "yemek-masasi-neva",
    "title": "NEVA Yemek Masası",
    "subtitle": "Yemek Odası Masası",
    "category": "Yemek Masaları",
    "rating": 4.7,
    "reviewsCount": 11,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/neva masa 1.jpg",
    "gallery": [
      "images/urunler/neva masa 1.jpg",
      "images/urunler/neva masa 2.jpg",
      "images/urunler/neva masa 3.jpg"
    ],
    "materials": [
      "Masif Meşe",
      "Ahşap Ayak",
      "Koruyucu Cila Katmanı"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "165 cm",
      "height": "76 cm",
      "depth": "90 cm"
    },
    "weight": "42 kg",
    "description": "NEVA yemek masası; hafif ve zarif görünümüyle küçük yemek alanlarına ferahlık kazandırır.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Meşe"
      },
      {
        "label": "Kapasite",
        "value": "4-6 Kişilik"
      },
      {
        "label": "Yüzey",
        "value": "Koruyucu Cila Katmanı"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "yemek-masasi-rana",
    "title": "RANA Yemek Masası",
    "subtitle": "Yemek Odası Masası",
    "category": "Yemek Masaları",
    "rating": 4.8,
    "reviewsCount": 15,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/rana masa 1.jpg",
    "gallery": [
      "images/urunler/rana masa 1.jpg",
      "images/urunler/rana masa 2.jpg",
      "images/urunler/rana masa 3.jpg"
    ],
    "materials": [
      "Masif Meşe",
      "Ahşap Ayak",
      "Koruyucu Cila Katmanı"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "175 cm",
      "height": "76 cm",
      "depth": "92 cm"
    },
    "weight": "47 kg",
    "description": "RANA yemek masası; modern çizgileri ve sağlam yapısıyla hem günlük kullanımda hem özel davetlerde şıklığı korur.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Meşe"
      },
      {
        "label": "Kapasite",
        "value": "6 Kişilik"
      },
      {
        "label": "Yüzey",
        "value": "Koruyucu Cila Katmanı"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "yemek-masasi-viona",
    "title": "VİONA Yemek Masası",
    "subtitle": "Yemek Odası Masası",
    "category": "Yemek Masaları",
    "rating": 4.9,
    "reviewsCount": 24,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/viona masa 1.jpg",
    "gallery": [
      "images/urunler/viona masa 1.jpg",
      "images/urunler/viona masa 2.jpg",
      "images/urunler/viona masa 3.jpg"
    ],
    "materials": [
      "Masif Meşe",
      "Ahşap Ayak",
      "Koruyucu Cila Katmanı"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "180 cm",
      "height": "76 cm",
      "depth": "95 cm"
    },
    "weight": "50 kg",
    "description": "VİONA yemek masası; özenli ahşap işçiliği ve şık duruşuyla yemek odanızın merkezinde yer alacak.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Meşe"
      },
      {
        "label": "Kapasite",
        "value": "6-8 Kişilik"
      },
      {
        "label": "Yüzey",
        "value": "Koruyucu Cila Katmanı"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  },
  {
    "id": "yemek-masasi-zenit",
    "title": "ZENİT Yemek Masası",
    "subtitle": "Yemek Odası Masası",
    "category": "Yemek Masaları",
    "rating": 4.8,
    "reviewsCount": 18,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "leadTime": "24 Saat",
    "image": "images/urunler/zenit masa 1.jpg",
    "gallery": [
      "images/urunler/zenit masa 1.jpg",
      "images/urunler/zenit masa 2.jpg",
      "images/urunler/zenit masa 3.jpg"
    ],
    "materials": [
      "Masif Meşe",
      "Ahşap Ayak",
      "Koruyucu Cila Katmanı"
    ],
    "fabrics": [],
    "dimensions": {
      "width": "190 cm",
      "height": "76 cm",
      "depth": "100 cm"
    },
    "weight": "54 kg",
    "description": "ZENİT yemek masası; geniş yüzeyi ve zarif masif iskeletiyle uzun sofralar ve keyifli sohbetler için tasarlandı.",
    "specs": [
      {
        "label": "Malzeme",
        "value": "Masif Meşe"
      },
      {
        "label": "Kapasite",
        "value": "8 Kişilik"
      },
      {
        "label": "Yüzey",
        "value": "Koruyucu Cila Katmanı"
      },
      {
        "label": "Garanti",
        "value": "3 Yıl"
      }
    ]
  }
];

const PROJECTS = [
  {
    id: "proj-grand-hotel-istanbul",
    title: "Grand Lüks Otel İstanbul",
    category: "Otel Projeleri",
    location: "İstanbul, Türkiye",
    year: "2025",
    scope: "120 Özel Üretim Sandalye, 35 Süit Koltuk Takımı, 4 Lobi Barı",
    heroImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85"
    ],
    client: "Prestige Hospitality Grubu",
    architect: "Studio Mimarlık & Tasarım",
    description: "ŞEHZADE, otelin restoranı ve lobi salonu için özel yatak odası ve oturma grubu mobilyaları üretti.",
    featuredProducts: ["pc-asli", "sifonyer-asli"]
  },
  {
    id: "proj-villa-ankara",
    title: "Villa Özel Konut Projesi",
    category: "Konut Projeleri",
    location: "Ankara, Türkiye",
    year: "2026",
    scope: "Komple Konut Özel Mobilya Paketi (Yatak Odası, Salon, Yemek Odası)",
    heroImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
    ],
    client: "Özel Müşteri",
    architect: "Anadolu Mimarlık Atölyesi",
    description: "Masif meşe yatak odası takımı, çalışma masası ve dolap içeren kişiye özel konut mobilyası paketi.",
    featuredProducts: ["dolap-asli", "sifonyer-atlas"]
  },
  {
    id: "proj-restoran-izmir",
    title: "Prestige Gurme Restoran",
    category: "Restoran Projeleri",
    location: "İzmir, Türkiye",
    year: "2025",
    scope: "80 Meşe Sandalye, 20 Ceviz Masa, Özel Bar Alanı",
    heroImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=85"
    ],
    client: "Prestige Gastronomi",
    architect: "Ege Mimarlık Ofisi",
    description: "Masif ceviz ve meşe deriden üretilen eksiksiz mobilya takımı.",
    featuredProducts: ["pc-nefes", "dolap-nefes"]
  }
];

// ================================================================
// UYGULAMA DURUMU
// ================================================================
const state = {
  currentCategory: 'All',
  currentModalCategory: 'All'
};

// Mobil alt navigasyon barı: "Projeler" sekmesini göster/gizle
// Tekrar görünür yapmak için değeri true yapın (tek satır değişiklik).
const SHOW_PROJECTS_TAB = false;

if (!SHOW_PROJECTS_TAB) {
  document.querySelectorAll('.mobile-bottom-item[data-tab="projects"]').forEach(el => el.style.display = 'none');
}

// Katalog PDF — Google Drive harici bağlantı (site içinde PDF tutulmaz)
const CATALOG_URL = 'https://drive.google.com/uc?export=download&id=17pfNE_z0O2GJWfcDRgI9cZtFGp30CzcU';

let currentWaOrderMsg = '';

// Global fonksiyonlar
window.openQuickView = openQuickView;
window.sendWhatsAppOrder = sendWhatsAppOrder;
window.copyWaOrderText = copyWaOrderText;
window.openProjectModal = openProjectModal;
window.closeModal = closeModal;
window.openCatalogModal = openCatalogModal;
window.openProductsModal = openProductsModal;
window.filterModalCatalog = filterModalCatalog;
window.openProjectsModal = openProjectsModal;
window.toggleMobileMenu = toggleMobileMenu;
window.closeMobileMenu = closeMobileMenu;

function toggleMobileMenu() {
  const drawer = document.getElementById('mobileDrawerBackdrop');
  if (drawer) drawer.classList.toggle('active');
}

function closeMobileMenu() {
  const drawer = document.getElementById('mobileDrawerBackdrop');
  if (drawer) drawer.classList.remove('active');
}

window.openMobileSearch = function () {
  closeMobileMenu();
  openModal('searchModalBackdrop');
  const inp = document.getElementById('searchInput');
  if (inp) inp.focus();
};

// DOM yüklendi
function initApp() {
  renderModalProducts();
  renderModalProjects();
  setupEventListeners();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// WhatsApp Sipariş Sistemi
function copyWaOrderText() {
  if (!currentWaOrderMsg) return;
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(currentWaOrderMsg)
      .then(() => showToast('✓ Sipariş metni panoya kopyalandı!'))
      .catch(() => fallbackCopyText(currentWaOrderMsg));
  } else {
    fallbackCopyText(currentWaOrderMsg);
  }
}

function fallbackCopyText(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); showToast('✓ Sipariş metni panoya kopyalandı!'); }
  catch (e) { showToast('Panoya kopyalanamadı.'); }
  document.body.removeChild(ta);
}

function sendWhatsAppOrder(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;

  let msg = `Merhaba ŞEHZADE Mobilya,\n\nAşağıdaki ürün için sipariş vermek istiyorum:\n\n📦 Ürün: ${p.title}\n\nSipariş süreci ve detaylar hakkında bilgi verebilir misiniz?`;

  currentWaOrderMsg = msg;
  const preview = document.getElementById('waOrderTextPreview');
  const launchBtn = document.getElementById('waDirectLaunchBtn');
  if (preview) preview.textContent = msg;

  const waUrl = `https://api.whatsapp.com/send?phone=905525795151&text=${encodeURIComponent(msg)}`;
  if (launchBtn) launchBtn.href = waUrl;

  openModal('whatsappModalBackdrop');
  window.open(waUrl, '_blank');
}

// Ürünler Modal
// Genç Odası kategori grubunu destekle (takım + alt kategoriler)
const GENC_SUBCATS = ['Genç Odası', 'Genç Odası Takımı', 'Çalışma Masası', 'Şifonyer', 'Komodin', 'Dolap'];
const YEMEK_SUBCATS = ['Yemek Odası', 'Yemek Odası Takımları', 'Sandalyeler', 'Yemek Masaları'];

function renderModalProducts() {
  const container = document.getElementById('modalProductsGrid');
  if (!container) return;

  let filtered;
  if (state.currentModalCategory === 'All') {
    filtered = PRODUCTS;
  } else if (state.currentModalCategory === 'Genç Odası') {
    // Tüm genç odası alt kategorileri
    filtered = PRODUCTS.filter(p => GENC_SUBCATS.includes(p.category));
  } else if (state.currentModalCategory === 'Yemek Odası') {
    // Tüm yemek odası alt kategorileri
    filtered = PRODUCTS.filter(p => YEMEK_SUBCATS.includes(p.category));
  } else {
    filtered = PRODUCTS.filter(p => p.category === state.currentModalCategory);
  }

  if (filtered.length === 0) {
    container.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--color-text-muted);padding:3rem 0;">Bu kategoride henüz ürün bulunmamaktadır.</p>';
    return;
  }

  container.innerHTML = filtered.map(p => `
    <div class="product-card" onclick="location.href='product.html?id=${p.id}'" style="cursor:pointer;">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.title}" class="product-img" loading="lazy">
        <div class="product-badge-group">
          ${p.isNew ? `<span class="badge badge-new">Yeni</span>` : ''}
          ${p.isBestseller ? `<span class="badge badge-wood">Çok Satan</span>` : ''}
        </div>
        <button class="btn btn-primary product-quick-btn" onclick="location.href='product.html?id=${p.id}'">
          Detaylı İncele
        </button>
      </div>
      <div class="product-info">
        <span class="product-category-text">${p.category} ⬢ ${p.materials[0]}</span>
        <h3 class="product-title">${p.title}</h3>
        <p class="product-desc">${p.description}</p>
        <div class="product-footer">
          <span class="product-category-text" style="font-size:0.8rem;font-weight:600;color:var(--color-secondary);">1 Günde Hazır</span>
          <button class="btn btn-outline btn-add-quote" style="display:flex;align-items:center;gap:0.4rem;" onclick="event.stopPropagation();sendWhatsAppOrder('${p.id}')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
            Sipariş Ver
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function openProductsModal(category = 'All') {
  state.currentModalCategory = category;
  filterModalCatalog(category);
  openModal('productsModalBackdrop');
}

function filterModalCatalog(category) {
  state.currentModalCategory = category;
  document.querySelectorAll('#modalCategoryFilterBtns .filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-cat') === category);
  });
  renderModalProducts();
}

// Quick View Modal
function openQuickView(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;

  const content = document.getElementById('quickViewModalContent');
  if (!content) return;

  content.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:2.5rem;align-items:start;">
      <div>
        <div class="qv-img-container">
          <img id="qvMainImg" src="${p.image}" alt="${p.title}" style="width:100%;height:100%;object-fit:cover;">
        </div>
        <div style="display:flex;gap:0.8rem;overflow-x:auto;">
          ${p.gallery.map(img => `<img src="${img}" style="width:70px;height:70px;object-fit:cover;border-radius:var(--radius-md);cursor:pointer;border:1px solid var(--color-border);" onclick="document.getElementById('qvMainImg').src='${img}'">`).join('')}
        </div>
      </div>
      <div>
        <span class="badge badge-wood" style="margin-bottom:0.6rem;display:inline-block;">${p.category}</span>
        <h2 class="font-heading" style="font-size:2rem;margin-bottom:0.4rem;">${p.title}</h2>
        <p style="color:var(--color-text-muted);font-size:0.9rem;margin-bottom:1.2rem;">${p.subtitle}</p>
        <div style="font-size:0.95rem;font-weight:500;color:var(--color-secondary);margin-bottom:1.5rem;">
          ⏱️ İmalat Süresi: <strong>${p.leadTime}</strong>
        </div>
        <div style="background:var(--color-bg);padding:1.2rem;border-radius:var(--radius-lg);border:1px solid var(--color-border);margin-bottom:1.8rem;">
          <h4 style="font-size:0.9rem;margin-bottom:0.8rem;font-family:var(--font-body);font-weight:600;">Teknik Ölçüler</h4>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:0.8rem;font-size:0.88rem;text-align:center;">
            <div style="background:var(--color-card);padding:0.6rem;border-radius:var(--radius-md);border:1px solid var(--color-border);">
              <span style="display:block;font-size:0.75rem;color:var(--color-text-muted);margin-bottom:0.2rem;">Genişlik</span>
              <strong>${p.dimensions.width}</strong>
            </div>
            <div style="background:var(--color-card);padding:0.6rem;border-radius:var(--radius-md);border:1px solid var(--color-border);">
              <span style="display:block;font-size:0.75rem;color:var(--color-text-muted);margin-bottom:0.2rem;">Yükseklik</span>
              <strong>${p.dimensions.height}</strong>
            </div>
            <div style="background:var(--color-card);padding:0.6rem;border-radius:var(--radius-md);border:1px solid var(--color-border);">
              <span style="display:block;font-size:0.75rem;color:var(--color-text-muted);margin-bottom:0.2rem;">Derinlik</span>
              <strong>${p.dimensions.depth}</strong>
            </div>
          </div>
        </div>
        <button class="btn btn-primary" style="width:100%;padding:1rem;background:#25D366;color:#FFF;border:none;display:flex;align-items:center;justify-content:center;gap:0.6rem;font-weight:600;" onclick="sendWhatsAppOrder('${p.id}')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
          WhatsApp ile Sipariş Talebi Gönder
        </button>
      </div>
    </div>
  `;

  openModal('quickViewModalBackdrop');
}

// Projeler Modal
function openProjectsModal() {
  renderModalProjects();
  openModal('projectsModalBackdrop');
}

function renderModalProjects() {
  const container = document.getElementById('modalProjectsGrid');
  if (!container) return;
  container.innerHTML = PROJECTS.map(proj => `
    <div class="project-card" onclick="openProjectModal('${proj.id}')" style="cursor:pointer;">
      <img src="${proj.heroImage}" alt="${proj.title}" class="project-img" loading="lazy">
      <div class="project-info-overlay">
        <span class="project-location">${proj.location} ⬢ ${proj.year}</span>
        <h3 class="project-title-text">${proj.title}</h3>
        <p style="font-size:0.85rem;color:rgba(255,255,255,0.8);">${proj.client}</p>
      </div>
    </div>
  `).join('');
}

function openProjectModal(projectId) {
  const proj = PROJECTS.find(p => p.id === projectId);
  if (!proj) return;
  const content = document.getElementById('projectModalContent');
  if (!content) return;

  content.innerHTML = `
    <span class="section-tag">${proj.category} ⬢ ${proj.year}</span>
    <h2 class="font-heading" style="font-size:2.2rem;margin-bottom:0.4rem;">${proj.title}</h2>
    <p style="color:var(--color-secondary);font-weight:500;margin-bottom:1.5rem;">${proj.location} • ${proj.architect}</p>
    <div style="height:380px;border-radius:var(--radius-lg);overflow:hidden;margin-bottom:1.8rem;">
      <img src="${proj.heroImage}" alt="${proj.title}" style="width:100%;height:100%;object-fit:cover;">
    </div>
    <div style="display:grid;grid-template-columns:2fr 1fr;gap:2rem;">
      <div>
        <h3 style="font-size:1.2rem;margin-bottom:0.6rem;">Proje Özeti</h3>
        <p style="color:var(--color-text-muted);font-size:0.95rem;line-height:1.8;margin-bottom:1.5rem;">${proj.description}</p>
        <h4 style="font-size:1rem;margin-bottom:0.6rem;">İmalat Kapsamı</h4>
        <p style="color:var(--color-text-muted);font-size:0.9rem;">${proj.scope}</p>
      </div>
      <div style="background:var(--color-bg);padding:1.5rem;border-radius:var(--radius-lg);border:1px solid var(--color-border);">
        <h4 style="font-size:0.95rem;margin-bottom:1rem;color:var(--color-primary);">Kullanılan Mobilya Modelleri</h4>
        ${proj.featuredProducts.map(pId => {
    const product = PRODUCTS.find(x => x.id === pId);
    if (!product) return '';
    return `<div style="display:flex;gap:0.8rem;align-items:center;margin-bottom:0.8rem;cursor:pointer;" onclick="location.href='product.html?id=${product.id}'">
            <img src="${product.image}" style="width:48px;height:48px;border-radius:var(--radius-sm);object-fit:cover;">
            <div>
              <h5 style="font-size:0.85rem;font-family:var(--font-body);">${product.title}</h5>
              <span style="font-size:0.75rem;color:var(--color-secondary);">İncele  </span>
            </div>
          </div>`;
  }).join('')}
      </div>
    </div>
  `;

  openModal('projectModalBackdrop');
}

// Modal Kontrolleri
function openCatalogModal() {
  triggerCatalogDownload();
}
function triggerCatalogDownload() {
  window.open(CATALOG_URL, '_blank');
  showToast('✓ 2026 Kataloğu İndiriliyor...');
}
function openKurulumModal() {
  openModal('kurulumModalBackdrop');
  const vid = document.getElementById('kurulumVideoPlayer');
  if (vid) {
    vid.currentTime = 0;
    vid.play().catch(() => { });
  }
}
function closeKurulumModal() {
  const vid = document.getElementById('kurulumVideoPlayer');
  if (vid) vid.pause();
  closeModal('kurulumModalBackdrop');
}
function openModal(id) { const m = document.getElementById(id); if (m) m.classList.add('active'); }
function closeModal(id) {
  if (id === 'kurulumModalBackdrop') {
    const vid = document.getElementById('kurulumVideoPlayer');
    if (vid) vid.pause();
  }
  const m = document.getElementById(id);
  if (m) m.classList.remove('active');
}

// Event Listeners
function setupEventListeners() {
  const catBtn = document.getElementById('catalogModalBtn');
  if (catBtn) catBtn.addEventListener('click', openCatalogModal);

  const catForm = document.getElementById('catalogDownloadForm');
  if (catForm) {
    catForm.addEventListener('submit', e => {
      e.preventDefault();
      triggerCatalogDownload();
      closeModal('catalogModalBackdrop');
    });
  }

  const sBtn = document.getElementById('searchOpenBtn');
  if (sBtn) {
    sBtn.addEventListener('click', () => {
      openModal('searchModalBackdrop');
      const inp = document.getElementById('searchInput');
      if (inp) inp.focus();
    });
  }

  const sInput = document.getElementById('searchInput');
  if (sInput) {
    sInput.addEventListener('input', e => {
      const q = e.target.value.toLowerCase().trim();
      const list = document.getElementById('searchResultsList');
      if (!list) return;
      if (!q) { list.innerHTML = ''; return; }
      const matches = PRODUCTS.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.materials.some(m => m.toLowerCase().includes(q))
      );
      list.innerHTML = matches.map(m => `
        <div style="display:flex;gap:1rem;align-items:center;padding:0.8rem 0;border-bottom:1px solid var(--color-border);cursor:pointer;" onclick="location.href='product.html?id=${m.id}'">
          <img src="${m.image}" style="width:50px;height:50px;border-radius:var(--radius-sm);object-fit:cover;">
          <div>
            <h4 style="font-size:0.9rem;font-family:var(--font-body);">${m.title}</h4>
            <span style="font-size:0.78rem;color:var(--color-secondary);">${m.category} ⬢ 1 Günde Hazır</span>
          </div>
        </div>
      `).join('') || '<p style="color:#888;font-size:0.9rem;padding:1rem 0;">Eşleşen ürün bulunamadı.</p>';
    });
  }

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) backdrop.classList.remove('active');
    });
  });
}

// Toast Bildirimleri
function showToast(msg) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
    <span>${msg}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Transparent header -> solid on scroll
(function () {
  const headerEl = document.getElementById('mainHeader');
  if (!headerEl) return;
  const innerPage = document.body.dataset.page === 'products' || document.body.dataset.page === 'product';
  const updateHeader = () => {
    headerEl.classList.toggle('scrolled', innerPage || window.scrollY > 30);
  };
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();
})();

// ==========================================================================
// Ayrı Sayfalar: products.html (Ürün Kataloğu) & product.html (Ürün Detay)
// ==========================================================================

function productsPageFiltered() {
  const cat = state.currentModalCategory;
  if (cat === 'All') return PRODUCTS;
  if (cat === 'Genç Odası') return PRODUCTS.filter(p => GENC_SUBCATS.includes(p.category));
  if (cat === 'Yemek Odası') return PRODUCTS.filter(p => YEMEK_SUBCATS.includes(p.category));
  return PRODUCTS.filter(p => p.category === cat);
}

function productCardHtml(p) {
  return `
    <div class="product-card" onclick="location.href='product.html?id=${p.id}'" style="cursor:pointer;">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.title}" class="product-img" loading="lazy">
        <div class="product-badge-group">
          ${p.isNew ? `<span class="badge badge-new">Yeni</span>` : ''}
          ${p.isBestseller ? `<span class="badge badge-wood">Çok Satan</span>` : ''}
        </div>
        <button class="btn btn-primary product-quick-btn" onclick="event.stopPropagation(); location.href='product.html?id=${p.id}'">
          Detaylı İncele
        </button>
      </div>
      <div class="product-info">
        <span class="product-category-text">${p.category} ⬢ ${p.materials[0]}</span>
        <h3 class="product-title">${p.title}</h3>
        <p class="product-desc">${p.description}</p>
        <div class="product-footer">
          <span class="product-category-text" style="font-size:0.8rem;font-weight:600;color:var(--color-secondary);">1 Günde Hazır</span>
          <button class="btn btn-outline btn-add-quote" style="display:flex;align-items:center;gap:0.4rem;" onclick="event.stopPropagation();sendWhatsAppOrder('${p.id}')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
            Sipariş Ver
          </button>
        </div>
      </div>
    </div>
  `;
}

function filterProductsPage(category) {
  state.currentModalCategory = category;
  document.querySelectorAll('.cat-select-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-cat') === category);
  });
  expandCategoryParents(category);
  const container = document.getElementById('productsPageGrid');
  if (!container) return;
  const filtered = productsPageFiltered();
  if (filtered.length === 0) {
    container.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--color-text-muted);padding:3rem 0;">Bu kategoride henüz ürün bulunmamaktadır.</p>';
  } else {
    container.innerHTML = filtered.map(productCardHtml).join('');
    document.querySelectorAll('.product-card img').forEach(img => img.setAttribute('loading', 'lazy'));
  }
  const titleEl = document.getElementById('productsPageTitle');
  if (titleEl) titleEl.textContent = category === 'All' ? 'Ürünler' : category;
  const countEl = document.getElementById('productsCount');
  if (countEl) countEl.textContent = filtered.length + ' ürün';

  // Mobilde alt kategorisi olan (chevronlu) bir kategoriye dokunulduğunda
  // drawer'ı kapatma — alt kategoriler görünsün. Alt kategori seçilince kapanır.
  const isParent = Array.from(document.querySelectorAll('.sidebar-cat-parent > .cat-select-btn'))
    .some(btn => btn.getAttribute('data-cat') === category);
  if (!isParent) closeMobileCategories();
}

function toggleMobileCategories() {
  const drawer = document.getElementById('mobileCatDrawer');
  if (!drawer) return;
  if (drawer.classList.contains('open')) { closeMobileCategories(); return; }
  drawer.classList.add('open');
  const overlay = document.getElementById('mobileCatOverlay');
  if (overlay) overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMobileCategories() {
  const drawer = document.getElementById('mobileCatDrawer');
  if (drawer) drawer.classList.remove('open');
  const overlay = document.getElementById('mobileCatOverlay');
  if (overlay) overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function expandCategoryParents(category) {
  const allParents = Array.from(document.querySelectorAll('.sidebar-cat-parent'));

  const categoryParents = allParents.filter(li => {
    const parentBtn = li.querySelector(':scope > .cat-select-btn');
    return parentBtn && parentBtn.getAttribute('data-cat') === category;
  });

  const wasOpen = categoryParents.length > 0 && categoryParents.every(li => li.classList.contains('open'));

  allParents.forEach(li => {
    const parentBtn = li.querySelector(':scope > .cat-select-btn');
    const isParent = parentBtn && parentBtn.getAttribute('data-cat') === category;
    const isChild = Array.from(li.querySelectorAll('.sidebar-subcats .cat-select-btn'))
      .some(b => b.getAttribute('data-cat') === category);

    if (isParent) {
      li.classList.toggle('open', !wasOpen);
    } else if (isChild) {
      li.classList.add('open');
    } else {
      li.classList.remove('open');
    }
  });
}

function initProductsPage() {
  const params = new URLSearchParams(window.location.search);
  filterProductsPage(params.get('cat') || 'All');
}

function setPdMainImage(thumb, src) {
  const main = document.getElementById('pdMainImg');
  if (main) main.src = src;
  document.querySelectorAll('.pd-thumb').forEach(t => t.classList.toggle('active', t === thumb));
}

function renderProductDetailPage() {
  const container = document.getElementById('productDetailContent');
  if (!container) return;
  const params = new URLSearchParams(window.location.search);
  const p = PRODUCTS.find(x => x.id === params.get('id'));
  if (!p) {
    container.innerHTML = `
      <div style="text-align:center;padding:4rem 0;">
        <h2 class="section-title">Ürün Bulunamadı</h2>
        <p style="color:var(--color-text-muted);margin:1rem 0 2rem;">Aradığınız ürün kaldırılmış veya taşınmış olabilir.</p>
        <a href="products.html" class="btn btn-primary">Tüm Ürünlere Dön</a>
      </div>`;
    return;
  }

  document.title = p.title + ' | ŞEHZADE Mobilya';

  const related = PRODUCTS.filter(x => x.id !== p.id && (x.category === p.category || x.materials[0] === p.materials[0])).slice(0, 4);

  container.innerHTML = `
    <a href="products.html" class="pd-back-link">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
      Tüm Ürünlere Dön
    </a>

    <div class="pd-layout">
      <div class="pd-media">
        <div class="qv-img-container">
          <img id="pdMainImg" class="pd-main-img" src="${p.image}" alt="${p.title}">
        </div>
        <div class="pd-thumbs">
          ${p.gallery.map((img, i) => `<img class="pd-thumb${i === 0 ? ' active' : ''}" src="${img}" alt="${p.title}" onclick="setPdMainImage(this, '${img}')">`).join('')}
        </div>
      </div>

      <div class="pd-info">
        <div class="pd-cat-row">
          <span class="pd-cat">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7l9-4 9 4v10l-9 4-9-4V7z"/><path d="M3 7l9 4 9-4"/><path d="M12 11v10"/></svg>
            ${p.category} kategorisinde
          </span>
          ${p.isNew ? '<span class="badge badge-new">Yeni</span>' : ''}
          ${p.isBestseller ? '<span class="badge badge-wood">Çok Satan</span>' : ''}
        </div>
        <h1 class="pd-title">${p.title}</h1>
        <p class="pd-subtitle">${p.subtitle}</p>
        <div class="pd-lead-time">
          ⏱️ İmalat Süresi: <strong>${p.leadTime}</strong>
        </div>
        <div class="pd-block">
          <h4>Teknik Ölçüler</h4>
          <div class="pd-dims-grid">
            <div class="pd-dim"><span>Genişlik</span><strong>${p.dimensions.width}</strong></div>
            <div class="pd-dim"><span>Yükseklik</span><strong>${p.dimensions.height}</strong></div>
            <div class="pd-dim"><span>Derinlik</span><strong>${p.dimensions.depth}</strong></div>
          </div>
        </div>
        <div class="pd-block">
          <h4>Malzemeler</h4>
          <div class="pd-materials-list">
            ${p.materials.map(m => `<span class="badge" style="background:var(--color-bg);border:1px solid var(--color-border);color:var(--color-text-main);">${m}</span>`).join('')}
          </div>
        </div>
        <p class="pd-desc">${p.description}</p>
        <button class="pd-wa-btn" onclick="sendWhatsAppOrder('${p.id}')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
          WhatsApp ile Sipariş Talebi Gönder
        </button>
      </div>
    </div>

    ${related.length ? `
      <div class="pd-related">
        <h2 class="section-title" style="font-size:1.6rem;margin-bottom:1.5rem;">Benzer Ürünler</h2>
        <div class="products-grid">
          ${related.map(productCardHtml).join('')}
        </div>
      </div>` : ''}
  `;
}

if (document.body.dataset.page === 'products') {
  initProductsPage();
} else if (document.body.dataset.page === 'product') {
  renderProductDetailPage();
}



// Cinematic reveal for the HAKKIMIZDA photo
(function () {
  var media = document.querySelector('.about-media');
  if (!media || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        media.classList.add('is-visible');
        io.disconnect();
      }
    });
  }, { threshold: 0.25 });
  io.observe(media);
})();
