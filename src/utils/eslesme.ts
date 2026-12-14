import { MALZEME_TR } from '../constants/ceviriSozlugu';
import { HER_EVDE_OLANLAR, MALZEME_SOZLUGU } from '../constants/malzemeSozlugu';
import { Malzeme } from '../types';
import { kalanGun } from './tarih';

// Türkçe ad -> İngilizce ad (sözlükteki ilk karşılık)
const TERS_MALZEME: Record<string, string> = {};
for (const [ingilizce, turkce] of Object.entries(MALZEME_TR)) {
  if (!TERS_MALZEME[turkce]) TERS_MALZEME[turkce] = ingilizce;
}

export function ingilizceKarsilik(ad: string): string {
  // toLowerCase Türkçe I ve İ harflerini yanlış çevirdiği için önce elle değiştiriyoruz
  const kucuk = ad.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase().trim();
  return MALZEME_SOZLUGU[kucuk] ?? TERS_MALZEME[kucuk] ?? kucuk;
}

// "egg" kelimesi "eggs" ile eşleşir ama "eggplant" ile eşleşmez
function kelimeGeciyorMu(metin: string, kelime: string): boolean {
  const aranan = ` ${metin} `;
  return [kelime, `${kelime}s`, `${kelime}es`].some((hali) => aranan.includes(` ${hali} `));
}

// Tek bir malzemenin kilerde bulunup bulunmadığını kontrol eder
export function malzemeEvdeVarMi(tarifMalzemesi: string, kiler: Malzeme[]): boolean {
  const kilerdekiler = kiler
    .filter((m) => !m.sonKullanmaTarihi || kalanGun(m.sonKullanmaTarihi) >= 0)
    .map((m) => ingilizceKarsilik(m.ad));

  const aranan = tarifMalzemesi.toLowerCase().trim();
  if (HER_EVDE_OLANLAR.includes(aranan)) return true;

  return kilerdekiler.some((eldeki) => kelimeGeciyorMu(aranan, eldeki));
}

// Tarifin malzemelerinin yüzde kaçı kilerde var
export function eslesmeYuzdesi(tarifMalzemeleri: string[], kiler: Malzeme[]): number {
  const gerekenler = tarifMalzemeleri
    .map((m) => m.toLowerCase())
    .filter((m) => !HER_EVDE_OLANLAR.includes(m));

  if (gerekenler.length === 0) return 0;

  const evdeOlanlar = gerekenler.filter((gereken) => malzemeEvdeVarMi(gereken, kiler));
  return Math.round((evdeOlanlar.length / gerekenler.length) * 100);
}

// Son kullanma tarihi en yakın malzemeler önce gelir, "sinirGun" gün içinde bitenler alınır
export function acilMalzemeler(kiler: Malzeme[], sinirGun = 3): Malzeme[] {
  return kiler
    .filter((m) => m.sonKullanmaTarihi && kalanGun(m.sonKullanmaTarihi) >= 0 && kalanGun(m.sonKullanmaTarihi) <= sinirGun)
    .sort((a, b) => kalanGun(String(a.sonKullanmaTarihi)) - kalanGun(String(b.sonKullanmaTarihi)));
}

// Tarifte kullanılan kiler malzemeleri (süresi geçenler hariç)
export function kullanilanKilerOgeleri(tarifMalzemeleri: string[], kiler: Malzeme[]): Malzeme[] {
  const malzemeler = tarifMalzemeleri.map((m) => m.toLowerCase().trim());
  return kiler.filter((oge) => {
    if (oge.sonKullanmaTarihi && kalanGun(oge.sonKullanmaTarihi) < 0) return false;
    const ingilizce = ingilizceKarsilik(oge.ad);
    return malzemeler.some((m) => kelimeGeciyorMu(m, ingilizce));
  });
}
