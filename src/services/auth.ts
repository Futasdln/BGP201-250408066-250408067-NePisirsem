// Giriş/kayıt işlemleri. Şimdilik SAHTE veri döner.
import { Kullanici } from '../types';

export async function girisYap(email: string, sifre: string): Promise<Kullanici> {
  return { uid: '1', email: email, ad: 'Deneme Kullanıcı' };
}

export async function kayitOl(email: string, sifre: string, ad: string): Promise<Kullanici> {
  return { uid: '1', email: email, ad: ad };
}

export async function cikisYap(): Promise<void> {
  // H12'de doldurulacak
}
