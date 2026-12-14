// Kiler (evdeki malzemeler) Firestore'da users/{uid}/kiler altında saklanır
import { User } from 'firebase/auth';
import {
  addDoc,
  collection,
  CollectionReference,
  deleteDoc,
  deleteField,
  doc,
  getDocs,
  updateDoc,
} from 'firebase/firestore';
import { Malzeme } from '../types';
import { auth, db } from './firebase';

function girisliKullanici(): User {
  const kullanici = auth.currentUser;
  if (!kullanici) {
    throw new Error('Kileri kullanmak için giriş yapmalısın.');
  }
  return kullanici;
}

function kilerKoleksiyonu(): CollectionReference {
  return collection(db, 'users', girisliKullanici().uid, 'kiler');
}

// Firestore tanımsız (undefined) değer kabul etmez, boş tarih alana hiç yazılmaz
function kayitVerisi(malzeme: Omit<Malzeme, 'id'>) {
  return malzeme.sonKullanmaTarihi
    ? { ad: malzeme.ad, miktar: malzeme.miktar, sonKullanmaTarihi: malzeme.sonKullanmaTarihi }
    : { ad: malzeme.ad, miktar: malzeme.miktar };
}

// Giriş yapılmamışsa kiler boştur
export async function malzemeleriGetir(): Promise<Malzeme[]> {
  if (!auth.currentUser) return [];

  const sonuc = await getDocs(kilerKoleksiyonu());
  return sonuc.docs.map((kayit) => {
    const veri = kayit.data();
    return {
      id: kayit.id,
      ad: String(veri.ad),
      miktar: String(veri.miktar),
      sonKullanmaTarihi: veri.sonKullanmaTarihi ? String(veri.sonKullanmaTarihi) : undefined,
    };
  });
}

export async function malzemeEkle(malzeme: Omit<Malzeme, 'id'>): Promise<Malzeme> {
  const kayit = await addDoc(kilerKoleksiyonu(), kayitVerisi(malzeme));
  return { ...malzeme, id: kayit.id };
}

export async function malzemeGuncelle(id: string, malzeme: Omit<Malzeme, 'id'>): Promise<void> {
  const kullanici = girisliKullanici();
  await updateDoc(doc(db, 'users', kullanici.uid, 'kiler', id), {
    ad: malzeme.ad,
    miktar: malzeme.miktar,
    sonKullanmaTarihi: malzeme.sonKullanmaTarihi ?? deleteField(),
  });
}

export async function malzemeSil(id: string): Promise<void> {
  const kullanici = girisliKullanici();
  await deleteDoc(doc(db, 'users', kullanici.uid, 'kiler', id));
}
