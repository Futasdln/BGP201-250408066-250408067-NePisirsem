// Firebase Authentication ile giriş, kayıt ve çıkış işlemleri
import { FirebaseError } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import { Kullanici } from '../types';
import { auth } from './firebase';

function kullaniciyaCevir(kullanici: User): Kullanici {
  return {
    uid: kullanici.uid,
    email: kullanici.email ?? '',
    ad: kullanici.displayName ?? '',
  };
}

// Firebase hata kodlarını kullanıcının anlayacağı Türkçe mesaja çevirir
function hataMesajiOlustur(hata: unknown): Error {
  const kod = hata instanceof FirebaseError ? hata.code : '';

  if (kod.includes('api-key') || kod.includes('configuration')) {
    return new Error('Firebase ayarları eksik. .env dosyasını kontrol edin.');
  }
  switch (kod) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return new Error('E-posta veya şifre hatalı.');
    case 'auth/email-already-in-use':
      return new Error('Bu e-posta ile daha önce kayıt olunmuş.');
    case 'auth/weak-password':
      return new Error('Şifre çok zayıf, en az 6 karakter olmalı.');
    case 'auth/invalid-email':
      return new Error('E-posta adresi geçersiz.');
    case 'auth/too-many-requests':
      return new Error('Çok fazla deneme yapıldı, biraz bekleyip tekrar deneyin.');
    case 'auth/network-request-failed':
      return new Error('İnternet bağlantısı kurulamadı.');
    default:
      return new Error('İşlem yapılamadı. Lütfen tekrar deneyin.');
  }
}

export async function girisYap(email: string, sifre: string): Promise<Kullanici> {
  try {
    const sonuc = await signInWithEmailAndPassword(auth, email, sifre);
    return kullaniciyaCevir(sonuc.user);
  } catch (hata) {
    throw hataMesajiOlustur(hata);
  }
}

export async function kayitOl(email: string, sifre: string, ad: string): Promise<Kullanici> {
  try {
    const sonuc = await createUserWithEmailAndPassword(auth, email, sifre);
    await updateProfile(sonuc.user, { displayName: ad });
    return { uid: sonuc.user.uid, email: email, ad: ad };
  } catch (hata) {
    throw hataMesajiOlustur(hata);
  }
}

export async function cikisYap(): Promise<void> {
  await signOut(auth);
}

// Uygulama açılınca kayıtlı oturumu yakalar. Dönen fonksiyon dinlemeyi bırakır.
export function oturumuDinle(degisince: (kullanici: Kullanici | null) => void): () => void {
  return onAuthStateChanged(auth, (kullanici) => {
    degisince(kullanici ? kullaniciyaCevir(kullanici) : null);
  });
}
