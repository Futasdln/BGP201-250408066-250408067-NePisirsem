import { HER_EVDE_OLANLAR, MALZEME_SOZLUGU } from '../constants/malzemeSozlugu';
import { Malzeme } from '../types';
import { kalanGun } from './tarih';

function ingilizceKarsilik(ad: string): string {
  // toLowerCase Türkçe I ve İ harflerini yanlış çevirdiği için önce elle değiştiriyoruz
  const kucuk = ad.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase().trim();
  return MALZEME_SOZLUGU[kucuk] ?? kucuk;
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
