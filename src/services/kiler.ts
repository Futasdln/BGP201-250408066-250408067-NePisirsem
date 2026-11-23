// Kiler (evdeki malzemeler) işlemleri. Şimdilik SAHTE veri döner.
// H12'de gerçek Firestore koduyla değiştirilecek.
import { Malzeme } from '../types';

export async function malzemeleriGetir(): Promise<Malzeme[]> {
  return [
    { id: '1', ad: 'Domates', miktar: '3 adet' },
    { id: '2', ad: 'Yumurta', miktar: '6 adet', sonKullanmaTarihi: '2026-12-01' },
  ];
}

export async function malzemeEkle(malzeme: Malzeme): Promise<void> {
  // H12'de doldurulacak
}
