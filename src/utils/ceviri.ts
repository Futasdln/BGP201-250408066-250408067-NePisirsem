import { KELIME_TR, MALZEME_TR, YEMEK_ADLARI } from '../constants/ceviriSozlugu';
import { MALZEME_SOZLUGU } from '../constants/malzemeSozlugu';
import { onbellektenOku } from '../services/ceviri';

const kucukHarf = (metin: string) => metin.replace(/İ/g, 'i').replace(/I/g, 'ı').toLocaleLowerCase('tr-TR').trim();

function basHarfiBuyut(metin: string): string {
  return metin.charAt(0).toLocaleUpperCase('tr-TR') + metin.slice(1);
}

// Sözlükte yoksa null döner
export function malzemeTr(malzeme: string): string | null {
  const anahtar = malzeme.toLowerCase().trim();
  if (MALZEME_TR[anahtar]) return MALZEME_TR[anahtar];

  // Tüm kelimeler biliniyorsa kelime kelime çevrilir, biri bile eksikse servise bırakılır
  const kelimeler = anahtar.split(/\s+/);
  const cevrilen = kelimeler.map((kelime) => MALZEME_TR[kelime] ?? KELIME_TR[kelime]);
  return cevrilen.every(Boolean) ? cevrilen.join(' ') : null;
}

export function yemekAdiTr(ad: string): string | null {
  return YEMEK_ADLARI[ad.toLowerCase().trim()] ?? null;
}

// Listelerde: sözlük, yoksa daha önce çevrilmiş ad, yoksa özgün ad
export function gorunenAd(ad: string): string {
  return yemekAdiTr(ad) ?? onbellektenOku(ad) ?? ad;
}

// Türkçe aranan metni API'nin anlayacağı İngilizceye çevirir, bulamazsa metni aynen bırakır
export function aramayiIngilizceyeCevir(metin: string): string {
  const aranan = kucukHarf(metin);
  if (!aranan) return metin;

  if (MALZEME_SOZLUGU[aranan]) return MALZEME_SOZLUGU[aranan];

  for (const [ingilizce, turkce] of Object.entries(MALZEME_TR)) {
    if (kucukHarf(turkce) === aranan) return ingilizce;
  }
  for (const [ingilizce, turkce] of Object.entries(YEMEK_ADLARI)) {
    if (kucukHarf(turkce).includes(aranan)) return ingilizce;
  }
  return metin;
}

export { basHarfiBuyut };
