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

// Tarifin malzemelerinin yüzde kaçı kilerde var
export function eslesmeYuzdesi(tarifMalzemeleri: string[], kiler: Malzeme[]): number {
  const kilerdekiler = kiler
    .filter((m) => !m.sonKullanmaTarihi || kalanGun(m.sonKullanmaTarihi) >= 0)
    .map((m) => ingilizceKarsilik(m.ad));

  const gerekenler = tarifMalzemeleri
    .map((m) => m.toLowerCase())
    .filter((m) => !HER_EVDE_OLANLAR.includes(m));

  if (gerekenler.length === 0) return 0;

  const evdeOlanlar = gerekenler.filter((gereken) =>
    kilerdekiler.some((eldeki) => kelimeGeciyorMu(gereken, eldeki))
  );
  return Math.round((evdeOlanlar.length / gerekenler.length) * 100);
}
