// Alışveriş listesi, favoriler ve kendi tarifleri. Giriş yapılmışsa Firestore'da, misafirken bellekte tutulur.
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import {
  alisverisDurumunuGuncelle,
  alisverisiDinle,
  alisverisOgesiEkle,
  alisverisOgesiSil,
} from '../services/alisveris';
import { favorileriDinle, favoridenCikar, favoriyeEkle } from '../services/favoriler';
import { ozelTarifKaydet, ozelTarifleriDinle } from '../services/ozelTarifler';
import { planaYaz, planiDinle, plandanSil } from '../services/plan';
import { AlisverisOgesi, PlanOgesi, Tarif } from '../types';

export type YeniTarifGirdisi = {
  ad: string;
  kategori: string;
  malzemelerMetni: string;
  yapilis: string;
};

type UygulamaContextDegeri = {
  alisverisListesi: AlisverisOgesi[];
  favoriTarifIds: string[];
  ozelTarifler: Tarif[];
  haftalikPlan: PlanOgesi[];
  hata: string;
  alisverisEkle: (ad: string) => void;
  eksikleriAlisveriseAktar: (eksikMalzemeler: string[]) => number;
  alisverisDurumDegistir: (id: string) => void;
  alisverisSil: (id: string) => void;
  tamamlananlariTemizle: () => void;
  favoriDegistir: (tarifId: string) => void;
  ozelTarifEkle: (girdi: YeniTarifGirdisi) => Promise<Tarif>;
  planaEkle: (gun: number, tarif: Tarif) => void;
  plandanCikar: (gun: number) => void;
};

const UygulamaContext = createContext<UygulamaContextDegeri | undefined>(undefined);

const normalizeEt = (metin: string) => metin.trim().toLocaleLowerCase('tr-TR');
const yeniKimlik = () => `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
const KAYIT_HATASI = 'Değişiklik kaydedilemedi. İnternet bağlantını kontrol et.';

export function UygulamaProvider({ children }: { children: ReactNode }) {
  const { kullanici } = useAuth();
  const uid = kullanici ? kullanici.uid : null;

  const [alisverisListesi, setAlisverisListesi] = useState<AlisverisOgesi[]>([]);
  const [favoriTarifIds, setFavoriTarifIds] = useState<string[]>([]);
  const [ozelTarifler, setOzelTarifler] = useState<Tarif[]>([]);
  const [haftalikPlan, setHaftalikPlan] = useState<PlanOgesi[]>([]);
  const [hata, setHata] = useState('');

  // Giriş yapılınca bulut verisi dinlenir, çıkış yapılınca önceki kullanıcının verisi temizlenir
  useEffect(() => {
    setHata('');
    if (!uid) {
      setAlisverisListesi([]);
      setFavoriTarifIds([]);
      setOzelTarifler([]);
      setHaftalikPlan([]);
      return;
    }
    const okumaHatasi = () => setHata('Verilerin yüklenemedi.');
    const dinlemeler = [
      alisverisiDinle(setAlisverisListesi, okumaHatasi),
      favorileriDinle(setFavoriTarifIds, okumaHatasi),
      ozelTarifleriDinle(setOzelTarifler, okumaHatasi),
      planiDinle(setHaftalikPlan, okumaHatasi),
    ];
    return () => dinlemeler.forEach((dinlemeyiBirak) => dinlemeyiBirak());
  }, [uid]);

  // Bulut işlemleri beklenmeden başlatılır, hata olursa uyarı gösterilir
  function bulutaYaz(islem: Promise<unknown>) {
    islem.catch(() => setHata(KAYIT_HATASI));
  }

  function alisverisEkle(ad: string) {
    const temizAd = ad.trim();
    if (uid) {
      bulutaYaz(alisverisOgesiEkle(temizAd));
      return;
    }
    setAlisverisListesi((onceki) => [{ id: yeniKimlik(), ad: temizAd, alindiMi: false }, ...onceki]);
  }

  function eksikleriAlisveriseAktar(eksikMalzemeler: string[]): number {
    const mevcutlar = new Set(alisverisListesi.map((oge) => normalizeEt(oge.ad)));
    const eklenecekler: string[] = [];

    eksikMalzemeler.forEach((malzeme) => {
      const anahtar = normalizeEt(malzeme);
      if (anahtar && !mevcutlar.has(anahtar)) {
        mevcutlar.add(anahtar);
        eklenecekler.push(malzeme.trim());
      }
    });

    eklenecekler.forEach(alisverisEkle);
    return eklenecekler.length;
  }

  function alisverisDurumDegistir(id: string) {
    const oge = alisverisListesi.find((aranan) => aranan.id === id);
    if (!oge) return;
    if (uid) {
      bulutaYaz(alisverisDurumunuGuncelle(id, !oge.alindiMi));
      return;
    }
    setAlisverisListesi((onceki) =>
      onceki.map((eleman) => (eleman.id === id ? { ...eleman, alindiMi: !eleman.alindiMi } : eleman))
    );
  }

  function alisverisSil(id: string) {
    if (uid) {
      bulutaYaz(alisverisOgesiSil(id));
      return;
    }
    setAlisverisListesi((onceki) => onceki.filter((oge) => oge.id !== id));
  }

  function tamamlananlariTemizle() {
    alisverisListesi.filter((oge) => oge.alindiMi).forEach((oge) => alisverisSil(oge.id));
  }

  function favoriDegistir(tarifId: string) {
    const favoriMi = favoriTarifIds.includes(tarifId);
    if (uid) {
      bulutaYaz(favoriMi ? favoridenCikar(tarifId) : favoriyeEkle(tarifId));
      return;
    }
    setFavoriTarifIds((onceki) =>
      favoriMi ? onceki.filter((id) => id !== tarifId) : [...onceki, tarifId]
    );
  }

  async function ozelTarifEkle(girdi: YeniTarifGirdisi): Promise<Tarif> {
    const yeniTarif: Omit<Tarif, 'id'> = {
      ad: girdi.ad.trim(),
      kategori: girdi.kategori,
      bolge: 'Ev Yapımı',
      gorselUrl: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
      malzemeler: girdi.malzemelerMetni
        .split(',')
        .map((parca) => parca.trim())
        .filter(Boolean),
      yapilis: girdi.yapilis.trim(),
    };

    if (uid) {
      return ozelTarifKaydet(yeniTarif);
    }
    const yerelTarif: Tarif = { ...yeniTarif, id: `ozel-${yeniKimlik()}` };
    setOzelTarifler((onceki) => [yerelTarif, ...onceki]);
    return yerelTarif;
  }

  function planaEkle(gun: number, tarif: Tarif) {
    const oge: PlanOgesi = { gun, tarifId: tarif.id, tarifAd: tarif.ad, gorselUrl: tarif.gorselUrl };
    if (uid) {
      bulutaYaz(planaYaz(oge));
      return;
    }
    setHaftalikPlan((onceki) => [...onceki.filter((o) => o.gun !== gun), oge]);
  }

  function plandanCikar(gun: number) {
    if (uid) {
      bulutaYaz(plandanSil(gun));
      return;
    }
    setHaftalikPlan((onceki) => onceki.filter((o) => o.gun !== gun));
  }

  return (
    <UygulamaContext.Provider
      value={{
        alisverisListesi,
        favoriTarifIds,
        ozelTarifler,
        haftalikPlan,
        hata,
        alisverisEkle,
        eksikleriAlisveriseAktar,
        alisverisDurumDegistir,
        alisverisSil,
        tamamlananlariTemizle,
        favoriDegistir,
        ozelTarifEkle,
        planaEkle,
        plandanCikar,
      }}
    >
      {children}
    </UygulamaContext.Provider>
  );
}

export function useUygulama(): UygulamaContextDegeri {
  const baglam = useContext(UygulamaContext);
  if (!baglam) {
    throw new Error('useUygulama, UygulamaProvider içinde kullanılmalıdır');
  }
  return baglam;
}
