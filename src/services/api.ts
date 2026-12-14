import { ApiYanit } from '../types';

const API_URL = 'https://www.themealdb.com/api/json/v1/1';
const ZAMAN_ASIMI = 10000;

async function birIstek(adres: string): Promise<ApiYanit> {
  const kontrolcu = new AbortController();
  const sayac = setTimeout(() => kontrolcu.abort(), ZAMAN_ASIMI);
  try {
    const yanit = await fetch(adres, { signal: kontrolcu.signal });
    // fetch 404 veya 500 gelince hata fırlatmaz, bu yüzden kendimiz kontrol ediyoruz
    if (!yanit.ok) {
      throw new Error(`Sunucu hatası: ${yanit.status}`);
    }
    return (await yanit.json()) as ApiYanit;
  } finally {
    clearTimeout(sayac);
  }
}

// Bağlantı koparsa bir kez daha dener
export async function apiIstegi(yol: string): Promise<ApiYanit> {
  try {
    return await birIstek(`${API_URL}/${yol}`);
  } catch {
    return await birIstek(`${API_URL}/${yol}`);
  }
}
