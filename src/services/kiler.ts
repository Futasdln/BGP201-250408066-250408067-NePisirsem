// Kiler (evdeki malzemeler) işlemleri. Şimdilik SAHTE veri döner.
import { Malzeme } from '../types';

// Sahte kiler listesi. Uygulama kapanınca eklenenler silinir.
const sahteKiler: Malzeme[] = [
  { id: '1', ad: 'Domates', miktar: '3 adet' },
  { id: '2', ad: 'Yumurta', miktar: '6 adet', sonKullanmaTarihi: '2026-12-01' },
];

export async function malzemeleriGetir(): Promise<Malzeme[]> {
  return [...sahteKiler];
}

export async function malzemeEkle(malzeme: Omit<Malzeme, 'id'>): Promise<Malzeme> {
  const yeniMalzeme: Malzeme = { ...malzeme, id: Date.now().toString() };
  sahteKiler.push(yeniMalzeme);
  return yeniMalzeme;
}

export async function malzemeSil(id: string): Promise<void> {
  const sira = sahteKiler.findIndex((malzeme) => malzeme.id === id);
  if (sira === -1) {
    throw new Error('Silinecek malzeme bulunamadı.');
  }
  sahteKiler.splice(sira, 1);
}
