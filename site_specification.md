# YATEX Web Sitesi — AI Agent Kurulum ve Tasarım Şartnamesi (Prompt Spec)

Bu doküman, başka bir AI asistanına (Agent) doğrudan verilerek **YATEX** tarzında lüks, modern ve minimal bir mobilya imalatçısı ve katalog web sitesinin sıfırdan veya mevcut projede kusursuz şekilde kurulmasını sağlar.

---

## 1. Proje Genel Vizyonu & Teknolojik Yapı

- **Sektör / Marka**: Lüks İskandinav & Masif Ahşap Mobilya İmalatçısı (Sandalye, Masa, Berjer, Bar Sandalyesi, Dış Mekan).
- **Teknoloji**: HTML5, Vanilla CSS, Vanilla JavaScript (ES6 Modules), Node.js HTTP Server (`server.js`).
- **Dil**: Tamamen **Türkçe**.
- **Mobil Uyum**: Mobil öncelikli (Mobile-First) duyarlı ve esnek tasarım.

---

## 2. Tasarım Sistemi & Renk Paleti (Midnight Navy & Gold)

Tüm sitede aşağıdaki curated HSL / HEX renk paleti kullanılacaktır:

- **Ana Renk (Primary)**: `#070e36` (Derin Gece Mavisi / Midnight Royal Navy)
- **İkincil Renk (Secondary)**: `#192a78` (Kraliyet Safir Mavisi)
- **Vurgu Rengi (Accent)**: `#C89D67` (Sıcak Altın / Şampanya Vurgusu)
- **Zemin Rengi (Background)**: `#F7F9FC` (Ferah Porselen Mavisi Tint)
- **Kart Zeminleri (Card)**: `#FFFFFF` (Net Beyaz)
- **Ana Metin (Text Main)**: `#070e36`
- **İkincil Metin (Text Muted)**: `#4F5A7B`
- **Sınır Çizgileri (Border)**: `#E3E7F2`
- **Köşe Yuvarlama (Radius)**: Kartlar `12px`, Butonlar `9999px` (Pill) veya `6px`.

### Tipografi
- **Başlıklar (Headings)**: `Playfair Display`, serif.
- **Gövde Metinleri (Body)**: `Inter`, sans-serif.

### Koyu Mod (Dark Theme)
- `--color-bg`: `#03061A`
- `--color-card`: `#070E36`
- `--color-text-main`: `#F0F4FF`
- `--color-border`: `#141F52`

---

## 3. Kesin Tasarım ve İçerik Kuralları (Strict Rules)

1. **KESİNLİKLE FİYAT BULUNMAYACAK**:
   - Sitede, ürün kartlarında, modallarda, arama sonuçlarında, sıralama barında veya WhatsApp mesajlarında **hiçbir şekilde fiyat (TL, €, $, rakam) yazılmayacaktır**.
   - Fiyat yerine **teslimat / imalat süreleri** (örn: *14-21 Gün Teslimat*) ve malzeme bilgileri gösterilecektir.

2. **KESİNLİKLE FAVORİ / KALP İKONU OLMAYACAK**:
   - Sitenin hiçbir yerinde favorilere ekleme, kalp ikonu veya istek listesi (wishlist) bulunmayacaktır.

3. **ÜÜRÜN KARTINA TIKLAMA kuralı**:
   - Ürün kartının **resmine, başlığına veya gövdesine** tıklandığında doğrudan **Detaylı İnceleme Modalı (`openQuickView`)** açılacaktır.
   - Kart üzerindeki "Sipariş Ver" butonu `event.stopPropagation()` ile doğrudan WhatsApp Sipariş sürecini çalıştıracaktır.

4. **TELEFON NUMARASI**:
   - Sitedeki tüm telefon ve WhatsApp bağlantıları **`+90 537 967 32 43`** (`905379673243`) numarasına ayarlanacaktır.

---

## 4. Sayfa Yapısı & Düzen Mimarisi (Homepage Layout)

Ana sayfa kaydırma alanında **SADECE 2 BÖLÜM** yer alacaktır:

### A. Üst Bar (Top Bar) & Yapışkan Başlık (Header)
- **Top Bar**: Sol tarafta telefon numarası (`+90 537 967 32 43`), sağ tarafta Koyu Mod / Açık Mod değiştirici. (Üstte slogan, TRY para birimi ve TR dil ibaresi YOKTUR).
- **Sticky Header**:
  - Logo (`YATEX` - El İşçiliği Lüks Mobilya).
  - Navigasyon Menüsü: `Anasayfa`, `Ürünler` (Mega Menü dahil), `Hakkımızda`, `Projeler`, `İletişim`.
  - Sağ Aksiyonlar: Katalog Arama İkonu (`searchOpenBtn`) ve `Katalog` İndirme Butonu.

### B. Bölüm 1: Hero Karşılama Alanı (`#hero`)
- Arka planda lüks mobilya görsel slider'ı ve `#070e36` renk tonlu gradyan overlay.
- Rozet: `1988'den Beri Ahşap İşçiliği Ustası`.
- Başlık: `Modern Yaşam İçin Tasarlandı`.
- İstatistik Kartları: `35+ Yıllık Tecrübe`, `120.000+ Üretilen Ürün`, `45+ İhracat Ülkesi`.
- Tek Aksiyon Butonu: **`2026 Kataloğunu İndir`** ("Koleksiyonu Keşfet" butonu YOKTUR).

### C. Bölüm 2: Özel Hakkımızda Alanı (`#about`)
- Arka planda %12 opaklıkta şeffaf mobilya çizim render görseli (`.about-bg-furniture`).
- Başlık: Bold, büyük harfli **`HAKKIMIZDA`**.
- İçerik Metni (3 Paragraf):
  1. *"30 yılı aşkın sektör tecrübesiyle Yatex Mobilya, yaşam alanlarına konfor, estetik ve kalite kazandıran mobilya çözümleri sunmaktadır. Kurulduğu günden bu yana müşteri memnuniyetini temel ilke edinen firmamız; yatak, baza, başlık ve tamamlayıcı mobilya ürünlerinde modern tasarım anlayışını üstün işçilikle bir araya getirmektedir."*
  2. *"Üretimin her aşamasında kaliteli malzemeler ve güncel üretim teknolojilerini kullanan Yatex Mobilya, dayanıklı, şık ve fonksiyonel ürünleriyle hem bireysel hem de kurumsal müşterilerine güvenilir çözümler sunmaktadır. Değişen yaşam trendlerini yakından takip ederek yenilikçi tasarımlar geliştiren firmamız, her zevke ve ihtiyaca uygun ürün yelpazesiyle yaşam alanlarını daha konforlu hale getirmeyi hedeflemektedir."*
  3. *"Otuz yılı aşkın bilgi birikimi ve deneyimimizle; kalite, güven ve sürdürülebilir hizmet anlayışımızdan ödün vermeden, müşterilerimize uzun yıllar keyifle kullanabilecekleri ürünler sunmaya devam ediyoruz. Yatex Mobilya olarak, estetik ve konforu bir araya getirerek yaşam alanlarınıza değer katmaktan gurur duyuyoruz."*
- ("DEVAMI..." butonu YOKTUR).

### D. Alt Bilgi (Footer)
- Firma açıklaması, doğrudan proje hattı (`+90 537 967 32 43`), hızlı menü ve kurumsal bağlantılar.

---

## 5. Üst Bar Modallı Navigasyon Sistemi

Ana sayfa minimalist tutulurken, tüm ürünler ve projeler üst bardan erişilebilir modallara bağlanmıştır:

1. **`Ürünler` / Mega Menü**:
   - Tıklandığında ekranda tam ekran **`#productsModalBackdrop` (İskandinav Ürün Koleksiyonu)** modalı açılır.
   - İçerisinde kategori filtreleri (`Sandalyeler`, `Masalar`, `Berjerler`, `Bar Sandalyeleri`, `Dış Mekan`) yer alır.
2. **`Projeler`**:
   - Tıklandığında ekranda tam ekran **`#projectsModalBackdrop` (Tamamlanan Mimari Projeler)** modalı açılır.
3. **`İletişim`**:
   - Sayfa sonundaki `#footer` alanına yumuşak kaydırır.

---

## 6. WhatsApp Sipariş ve Çevrimdışı Yedeklama Sistemi

`wa.me` kısa linklerindeki DNS / çevrimdışı engellemelerini aşmak için:

1. **Evrensel API Bağlantısı**:
   - WhatsApp mesaj gönderme bağlantısı resmi `https://api.whatsapp.com/send?phone=905379673243&text=...` formatındadır.

2. **Detaylı Sipariş Modalı (`#whatsappModalBackdrop`)**:
   - "Sipariş Ver" veya "WhatsApp ile Sipariş Talebi Gönder" butonuna basıldığında açılır.
   - Sipariş detayını şık bir kutuda (`#waOrderTextPreview`) önizler.
   - İki ana buton içerir:
     - **WhatsApp'ta Aç ve Gönder →** (Doğrudan yönlendirme linki)
     - **📋 Sipariş Metnini Kopyala** (`copyWaOrderText()` ile kopyalama fallback'i)

---

## 7. Örnek JavaScript State & Event Yapısı (`app.js`)

```javascript
const state = {
  currentCategory: 'All',
  theme: localStorage.getItem('yatex_theme') || 'light'
};

// WhatsApp Sipariş Kopyalama
function copyWaOrderText() {
  if (!currentWaOrderMsg) return;
  navigator.clipboard.writeText(currentWaOrderMsg).then(() => {
    showToast('✓ Sipariş metni panoya kopyalandı!');
  });
}

// WhatsApp Ürün Siparişi
function sendWhatsAppOrder(productId, customFinish = null) {
  const p = PRODUCTS.find(prod => prod.id === productId);
  if (!p) return;

  let msg = `Merhaba YATEX Mobilya,\n\nAşağıdaki ürün için sipariş / teklif almak istiyorum:\n\n`;
  msg += `📦 Ürün: ${p.title}\n`;
  msg += `🎨 Ahşap Cila: ${customFinish || p.colors[0].name}\n`;
  msg += `📐 Ölçüler: ${p.dimensions.width} x ${p.dimensions.depth} x ${p.dimensions.height}\n`;
  msg += `⏱️ İmalat Süresi: ${p.leadTime}\n\n`;
  msg += `Sipariş süreci ve detaylar hakkında bilgi verebilir misiniz?`;

  const waUrl = `https://api.whatsapp.com/send?phone=905379673243&text=${encodeURIComponent(msg)}`;
  document.getElementById('waDirectLaunchBtn').href = waUrl;
  document.getElementById('waOrderTextPreview').textContent = msg;
  openModal('whatsappModalBackdrop');
  window.open(waUrl, '_blank');
}
```

---

## 8. Agent Başlangıç Komutu (Prompt Template)

Aşağıdaki metni başka bir AI Agent'a kopyalayarak projenizi anında bu standartta ürettirebilirsiniz:

> *"YATEX şartnamesinde tanımlanan `#070e36` Gece Mavisi renk paletine sahip, İskandinav lüks mobilya üreticisi web sitesini oluştur. Sitede fiyat ve kalp ikonları olmasın. Ana sayfada sadece Hero ve 3 paragraflık özel Hakkımızda bölümü bulunsun. Ürünler ve Projeler üst menüden modallar içinde açılsın. WhatsApp sipariş sistemi `api.whatsapp.com` ve metin kopyalama yedekli modal ile çalışsın."*
