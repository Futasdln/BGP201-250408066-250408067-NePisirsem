// Sözlükte olmayan metinler MyMemory ücretsiz çeviri servisiyle Türkçeye çevrilir.
// Sonuçlar bellekte ve telefonda saklanır, aynı metin bir daha istenmez.
import AsyncStorage from '@react-native-async-storage/async-storage';

const ADRES = 'https://api.mymemory.translated.net/get';
const ANAHTAR = 'ceviri:';
const PARCA_UZUNLUGU = 450;

const bellek = new Map<string, string>();

export function onbellektenOku(metin: string): string | null {
  return bellek.get(metin) ?? null;
}

// Servis en fazla 500 karakter kabul eder, bu yüzden uzun metin cümle sınırlarından bölünür
function parcala(metin: string): string[] {
  const cumleler = metin.split(/(?<=[.!?])\s+/);
  const parcalar: string[] = [];
  let simdiki = '';
  for (const cumle of cumleler) {
    if ((simdiki + ' ' + cumle).length > PARCA_UZUNLUGU && simdiki) {
      parcalar.push(simdiki);
      simdiki = cumle;
    } else {
      simdiki = simdiki ? `${simdiki} ${cumle}` : cumle;
    }
  }
  if (simdiki) parcalar.push(simdiki);
  return parcalar.flatMap((p) => (p.length > PARCA_UZUNLUGU ? [p.slice(0, PARCA_UZUNLUGU)] : [p]));
}

async function parcayiCevir(parca: string): Promise<string> {
  const yanit = await fetch(`${ADRES}?q=${encodeURIComponent(parca)}&langpair=en|tr`);
  if (!yanit.ok) throw new Error('Çeviri servisi yanıt vermedi');
  const veri = (await yanit.json()) as { responseStatus: number | string; responseData?: { translatedText?: string } };
  const sonuc = veri.responseData?.translatedText;
  // Günlük sınır dolunca servis hata metnini çeviri gibi döndürür
  if (Number(veri.responseStatus) !== 200 || !sonuc || sonuc.includes('MYMEMORY WARNING')) {
    throw new Error('Çeviri alınamadı');
  }
  return sonuc;
}

// Çeviri başarısız olursa özgün metin döner, ekran bozulmaz
export async function metniCevir(metin: string): Promise<string> {
  const temiz = metin.trim();
  if (!temiz) return metin;

  const bellektekiler = bellek.get(temiz);
  if (bellektekiler) return bellektekiler;

  try {
    const kayitli = await AsyncStorage.getItem(ANAHTAR + temiz);
    if (kayitli) {
      bellek.set(temiz, kayitli);
      return kayitli;
    }
    const parcalar = await Promise.all(parcala(temiz).map(parcayiCevir));
    const sonuc = parcalar.join(' ');
    bellek.set(temiz, sonuc);
    await AsyncStorage.setItem(ANAHTAR + temiz, sonuc);
    return sonuc;
  } catch {
    return metin;
  }
}
