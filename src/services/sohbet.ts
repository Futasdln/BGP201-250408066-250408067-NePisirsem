// Genel sohbet: bütün giriş yapmış kullanıcılar aynı "sohbet" koleksiyonunu görür
import {
  addDoc,
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { Mesaj } from '../types';
import { auth, db } from './firebase';

// Son 50 mesajı canlı dinler, yeni mesaj gelince "degisince" çalışır. Dönen fonksiyon dinlemeyi bırakır.
export function mesajlariDinle(
  degisince: (mesajlar: Mesaj[]) => void,
  hataOlunca: () => void
): () => void {
  const sorgu = query(collection(db, 'sohbet'), orderBy('zaman', 'desc'), limit(50));

  return onSnapshot(
    sorgu,
    (sonuc) => {
      degisince(
        sonuc.docs.map((kayit) => {
          // Gönderilen mesajın sunucu saati henüz yoksa tahmini saat kullanılır
          const veri = kayit.data({ serverTimestamps: 'estimate' });
          return {
            id: kayit.id,
            uid: String(veri.uid),
            ad: String(veri.ad),
            metin: String(veri.metin),
            zaman: veri.zaman instanceof Timestamp ? veri.zaman.toMillis() : Date.now(),
          };
        })
      );
    },
    hataOlunca
  );
}

export async function mesajGonder(metin: string): Promise<void> {
  const kullanici = auth.currentUser;
  if (!kullanici) {
    throw new Error('Mesaj göndermek için giriş yapmalısın.');
  }
  const ad = kullanici.displayName || (kullanici.email ?? 'Misafir').split('@')[0];

  await addDoc(collection(db, 'sohbet'), {
    uid: kullanici.uid,
    ad: ad,
    metin: metin.trim(),
    zaman: serverTimestamp(),
  });
}
