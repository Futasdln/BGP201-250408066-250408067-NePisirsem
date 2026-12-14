// Kullanıcının kendi eklediği tarifler users/{uid}/tarifler altında saklanır
import { addDoc, onSnapshot, orderBy, query } from 'firebase/firestore';
import { Tarif } from '../types';
import { kullaniciKoleksiyonu } from './koleksiyon';

export function ozelTarifleriDinle(
  degisince: (tarifler: Tarif[]) => void,
  hataOlunca: () => void
): () => void {
  const sorgu = query(kullaniciKoleksiyonu('tarifler'), orderBy('eklenme', 'desc'));

  return onSnapshot(
    sorgu,
    (sonuc) => {
      degisince(
        sonuc.docs.map((kayit) => {
          const veri = kayit.data();
          return {
            id: kayit.id,
            ad: String(veri.ad),
            kategori: String(veri.kategori),
            bolge: String(veri.bolge),
            gorselUrl: String(veri.gorselUrl),
            malzemeler: Array.isArray(veri.malzemeler) ? veri.malzemeler.map(String) : [],
            yapilis: String(veri.yapilis),
          };
        })
      );
    },
    hataOlunca
  );
}

export async function ozelTarifKaydet(tarif: Omit<Tarif, 'id'>): Promise<Tarif> {
  const kayit = await addDoc(kullaniciKoleksiyonu('tarifler'), { ...tarif, eklenme: Date.now() });
  return { ...tarif, id: kayit.id };
}
