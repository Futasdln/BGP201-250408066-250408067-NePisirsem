// Tarif işlemleri. Şimdilik SAHTE veri döner.
// H10'da gerçek TheMealDB API koduyla değiştirilecek.
import { Tarif } from '../types';

export async function tarifAra(malzemeAdi: string): Promise<Tarif[]> {
  return [
    {
      id: '1',
      ad: 'Menemen',
      kategori: 'Kahvaltı',
      gorselUrl: '',
      malzemeler: ['Domates', 'Yumurta'],
      yapilis: 'Domatesi pişir, yumurtayı ekle.',
    },
  ];
}
