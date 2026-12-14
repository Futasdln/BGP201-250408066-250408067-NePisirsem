// Kullanıcıya ait verilerin hepsi users/{uid}/... altında tutulur
import { collection, CollectionReference, doc, DocumentReference } from 'firebase/firestore';
import { auth, db } from './firebase';

function uidAl(): string {
  const kullanici = auth.currentUser;
  if (!kullanici) {
    throw new Error('Bu işlem için giriş yapmalısın.');
  }
  return kullanici.uid;
}

export function kullaniciKoleksiyonu(ad: string): CollectionReference {
  return collection(db, 'users', uidAl(), ad);
}

export function kullaniciBelgesi(koleksiyon: string, id: string): DocumentReference {
  return doc(db, 'users', uidAl(), koleksiyon, id);
}
