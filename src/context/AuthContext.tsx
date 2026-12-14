// Giriş yapan kullanıcıyı bütün ekranlarla paylaşır. Kullanıcı null ise misafirdir.
import { createContext, ReactNode, useEffect, useState } from 'react';
import * as authServisi from '../services/auth';
import { bildirimleriTemizle } from '../services/bildirim';
import { Kullanici } from '../types';

type AuthDegeri = {
  kullanici: Kullanici | null;
  girisYap: (email: string, sifre: string) => Promise<void>;
  kayitOl: (email: string, sifre: string, ad: string) => Promise<void>;
  cikisYap: () => Promise<void>;
};

export const AuthContext = createContext<AuthDegeri | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [kullanici, setKullanici] = useState<Kullanici | null>(null);

  // Uygulama açılınca daha önce giriş yapılmışsa oturum geri gelir
  useEffect(() => authServisi.oturumuDinle(setKullanici), []);

  async function girisYap(email: string, sifre: string) {
    setKullanici(await authServisi.girisYap(email, sifre));
  }

  async function kayitOl(email: string, sifre: string, ad: string) {
    setKullanici(await authServisi.kayitOl(email, sifre, ad));
  }

  async function cikisYap() {
    await authServisi.cikisYap();
    bildirimleriTemizle().catch(() => undefined);
    setKullanici(null);
  }

  return (
    <AuthContext.Provider value={{ kullanici, girisYap, kayitOl, cikisYap }}>
      {children}
    </AuthContext.Provider>
  );
}
