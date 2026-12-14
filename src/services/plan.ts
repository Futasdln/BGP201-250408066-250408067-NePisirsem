// Haftalık yemek planı users/{uid}/plan altında saklanır, belge adı gün numarasıdır (0-6)
import { deleteDoc, onSnapshot, setDoc } from 'firebase/firestore';
import { PlanOgesi } from '../types';
import { kullaniciBelgesi, kullaniciKoleksiyonu } from './koleksiyon';

export function planiDinle(degisince: (plan: PlanOgesi[]) => void, hataOlunca: () => void): () => void {
  return onSnapshot(
    kullaniciKoleksiyonu('plan'),
    (sonuc) => {
      degisince(
        sonuc.docs.map((kayit) => {
          const veri = kayit.data();
          return {
            gun: Number(kayit.id),
            tarifId: String(veri.tarifId),
            tarifAd: String(veri.tarifAd),
            gorselUrl: String(veri.gorselUrl),
          };
        })
      );
    },
    hataOlunca
  );
}

export async function planaYaz(oge: PlanOgesi): Promise<void> {
  await setDoc(kullaniciBelgesi('plan', String(oge.gun)), {
    tarifId: oge.tarifId,
    tarifAd: oge.tarifAd,
    gorselUrl: oge.gorselUrl,
  });
}

export async function plandanSil(gun: number): Promise<void> {
  await deleteDoc(kullaniciBelgesi('plan', String(gun)));
}
