// "2026-12-10" biçimindeki tarihe bugünden kaç gün kaldığını verir (geçmişse eksi)
export function kalanGun(tarih: string): number {
  const [yil, ay, gun] = tarih.split('-').map(Number);
  const hedef = new Date(yil, ay - 1, gun);
  const bugun = new Date();
  bugun.setHours(0, 0, 0, 0);
  return Math.round((hedef.getTime() - bugun.getTime()) / (1000 * 60 * 60 * 24));
}

// Mesaj saatini "14:05" biçiminde yazar
export function saatYaz(zaman: number): string {
  const tarih = new Date(zaman);
  const saat = String(tarih.getHours()).padStart(2, '0');
  const dakika = String(tarih.getMinutes()).padStart(2, '0');
  return `${saat}:${dakika}`;
}

const GUNLER = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const AYLAR = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
];

// "Pazartesi, 14 Aralık" biçiminde bugünün tarihi
export function bugunYaz(tarih: Date): string {
  return `${GUNLER[tarih.getDay()]}, ${tarih.getDate()} ${AYLAR[tarih.getMonth()]}`;
}

// Yılın kaçıncı haftasındayız, her yıl farklı sayı verir (haftanın tarifi için)
export function haftaNo(tarih: Date): number {
  const yilBasi = new Date(tarih.getFullYear(), 0, 1);
  const gun = Math.floor((tarih.getTime() - yilBasi.getTime()) / 86400000);
  return tarih.getFullYear() * 53 + Math.floor(gun / 7);
}

export function ayNo(tarih: Date): number {
  return tarih.getFullYear() * 12 + tarih.getMonth();
}

// Bugünden "gun" gün sonrasını "2026-12-21" biçiminde verir
export function gunSonrasi(gun: number): string {
  const tarih = new Date();
  tarih.setDate(tarih.getDate() + gun);
  const ay = String(tarih.getMonth() + 1).padStart(2, '0');
  const gunNo = String(tarih.getDate()).padStart(2, '0');
  return `${tarih.getFullYear()}-${ay}-${gunNo}`;
}

// Kalan güne göre "3 gün kaldı", "Yarın bitiyor" gibi kısa metin
export function kalanGunYaz(gun: number): string {
  if (gun < 0) return `${-gun} gün önce bitti`;
  if (gun === 0) return 'Bugün bitiyor';
  if (gun === 1) return 'Yarın bitiyor';
  return `${gun} gün kaldı`;
}
