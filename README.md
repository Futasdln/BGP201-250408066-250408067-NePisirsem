# NePişirsem 🍲

> BGP 201 Mobil Programlama Dersi Dönem Projesi

---

## 👥 Proje ve Öğrenci Bilgileri
- **Ders Adı:** BGP 201 Mobil Programlama
- **Proje Adı:** NePişirsem
- **Grup Üyeleri ve Görev Dağılımı (Yönerge Bölüm 3.7):**
  - **1. Geliştirici:** Arda Elibüyük (Frontend & UI/UX Geliştiricisi) - *Öğrenci No: 250408067*
    - **Sorumluluk Alanı:** Arayüz tasarımları, Dark Mode tema sistemi, navigasyon, Alışveriş Listesi, Favoriler, Özel Tarif Ekleme ve kullanıcı deneyimi (UX).
  - **2. Geliştirici:** Furkan Taşdelen (Backend, Veri & Mimari Geliştiricisi) - *Öğrenci No: 250408066*
    - **Sorumluluk Alanı:** Expo altyapısı, TheMealDB REST API entegrasyonu, malzeme eşleşme algoritması (`eslesme.ts`), `SectionList` kiler gruplama ve veri servisleri.
- **Kategori:** Yemek ve Tarif (Malzemeye Göre Tarif Bulma)

---

## 🎯 Uygulamanın Amacı
Kullanıcıların evlerindeki kiler malzemelerini kaydederek yapabilecekleri en uygun yemek tariflerini eşleşme yüzdesiyle bulmalarını sağlayan, gıda israfını önleyen ve eksik malzemelerden otomatik alışveriş listesi oluşturan akıllı mobil uygulama.

---

## 🚀 Özellik Listesi
- **Malzeme Bazlı Akıllı Tarif Eşleştirme:** Kilerdeki malzemelere göre tariflerin eşleşme oranlarıyla (`%100 Uyumlu`, `%75 Uyumlu`) azalan sırada listelenmesi.
- **Kiler Yönetimi (`SectionList`):** Son kullanma tarihine göre gruplanmış dinamik malzeme listesi, ekleme ve silme.
- **Detaylı Tarif Sayfası & Eksik Aktarımı:** Kilerde olan/olmayan malzemelerin ayrıştırılması ve eksiklerin tek tıkla Alışveriş Listesine aktarılması.
- **Alışveriş Listesi & Favoriler & Özel Tarif Ekleme:** Alınacakların takibi, favori tariflerin kaydedilmesi ve kullanıcının kendi tarifini oluşturabilmesi.
- **Canlı Arama, Kategori Filtresi & Yenileme:** TheMealDB API üzerinden anlık arama, kategori filtreleme ve pull-to-refresh.
- **Ek Özellik (Grup Şartı):** **Karanlık Tema (Dark Mode)** ve aydınlık tema arasında anlık geçiş desteği.

---

## 🛠️ Kullanılan Kütüphaneler ve API'ler
- **Temel Platform:** React Native (Expo) + TypeScript
- **Navigasyon:** `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`
- **Ekran & Güvenli Alan:** `react-native-screens`, `react-native-safe-area-context`
- **Harici REST API:** TheMealDB API (`services/api.ts`, `services/tarifler.ts`)

---

## 📱 Ekranlar (En Az 7 Ekran Şartı)
1. `TariflerEkrani` - Ana sayfa, arama, kategori filtresi ve eşleşme yüzdeli liste
2. `KilerEkrani` - `SectionList` ile gruplanmış kiler malzeme yönetimi
3. `AlisverisEkrani` - Dinamik alışveriş sepeti ve tamamlama
4. `TarifDetayEkrani` - Malzeme durumu, favorileme, eksikleri sepete aktarma ve yapılış
5. `MalzemeEkleEkrani` - Validasyonlu yeni malzeme ekleme formu
6. `FavorilerEkrani` - Favori olarak kaydedilen tarifler
7. `TarifEkleEkrani` - Kullanıcının kendi tarifini ekleyebildiği form ekranı
8. `ProfilEkrani` - İstatistikler, Karanlık Mod (Dark Mode) geçişi ve isteğe bağlı hesap ekranları (`GirisEkrani`, `KayitEkrani`)

---

## 💻 Kurulum ve Çalıştırma
```bash
npm install
npx expo start
```
Telefonda Expo Go uygulaması ile QR kod okutularak veya emülatörde açılır.

### TypeScript Kontrolü
```bash
npx tsc --noEmit
```

---

## 🤖 Yapay Zekâ Kullanım Beyanı
Bu projede arayüz bileşenlerinin tasarım desteği, tema sistemi (Dark Mode) ve ekran akışlarının yapılandırılmasında yapay zekâ araçlarından yardımcı olarak faydalanılmıştır. Tüm iş mantığı, ekran akışları ve kod yapısı grup üyeleri tarafından incelenmiş ve proje yönergesine uygun hale getirilmiştir.
