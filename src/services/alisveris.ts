// Alışveriş listesi Firestore'da users/{uid}/alisveris altında saklanır
import { addDoc, deleteDoc, onSnapshot, orderBy, query, updateDoc } from 'firebase/firestore';
import { AlisverisOgesi } from '../types';
import { kullaniciBelgesi, kullaniciKoleksiyonu } from './koleksiyon';

// Liste değiştikçe "degisince" çalışır. Dönen fonksiyon dinlemeyi bırakır.
export function alisverisiDinle(
  degisince: (liste: AlisverisOgesi[]) => void,
  hataOlunca: () => void
): () => void {
  const sorgu = query(kullaniciKoleksiyonu('alisveris'), orderBy('eklenme', 'desc'));

  return onSnapshot(
    sorgu,
    (sonuc) => {
      degisince(
        sonuc.docs.map((kayit) => ({
          id: kayit.id,
          ad: String(kayit.data().ad),
          alindiMi: kayit.data().alindiMi === true,
        }))
      );
    },
    hataOlunca
  );
}

export async function alisverisOgesiEkle(ad: string): Promise<void> {
  await addDoc(kullaniciKoleksiyonu('alisveris'), {
    ad: ad,
    alindiMi: false,
    eklenme: Date.now(),
  });
}

export async function alisverisDurumunuGuncelle(id: string, alindiMi: boolean): Promise<void> {
  await updateDoc(kullaniciBelgesi('alisveris', id), { alindiMi: alindiMi });
}

export async function alisverisOgesiSil(id: string): Promise<void> {
  await deleteDoc(kullaniciBelgesi('alisveris', id));
}
