import { ApiYanit } from '../types';

const API_URL = 'https://www.themealdb.com/api/json/v1/1';

export async function apiIstegi(yol: string): Promise<ApiYanit> {
  const yanit = await fetch(`${API_URL}/${yol}`);

  // fetch 404 veya 500 gelince hata fırlatmaz, bu yüzden kendimiz kontrol ediyoruz
  if (!yanit.ok) {
    throw new Error(`Sunucu hatası: ${yanit.status}`);
  }

  return (await yanit.json()) as ApiYanit;
}
