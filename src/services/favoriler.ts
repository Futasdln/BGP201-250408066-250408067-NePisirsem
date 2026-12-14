// Favori tarifler users/{uid}/favoriler altında saklanır, belge adı tarifin numarasıdır
import { deleteDoc, onSnapshot, setDoc } from 'firebase/firestore';
import { kullaniciBelgesi, kullaniciKoleksiyonu } from './koleksiyon';

export function favorileriDinle(
  degisince: (tarifNumaralari: string[]) => void,
  hataOlunca: () => void
): () => void {
  return onSnapshot(
    kullaniciKoleksiyonu('favoriler'),
    (sonuc) => degisince(sonuc.docs.map((kayit) => kayit.id)),
    hataOlunca
  );
}

export async function favoriyeEkle(tarifId: string): Promise<void> {
  await setDoc(kullaniciBelgesi('favoriler', tarifId), { eklenme: Date.now() });
}

export async function favoridenCikar(tarifId: string): Promise<void> {
  await deleteDoc(kullaniciBelgesi('favoriler', tarifId));
}
