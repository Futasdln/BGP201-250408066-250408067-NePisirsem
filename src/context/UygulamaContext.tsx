import { createContext, ReactNode, useContext, useState } from 'react';
import { AlisverisOgesi, Tarif } from '../types';

const BASLANGIC_ALISVERIS: AlisverisOgesi[] = [
  { id: '1', ad: 'Biber', alindiMi: false },
  { id: '2', ad: 'Susam Yağı', alindiMi: false },
  { id: '3', ad: 'Havuç', alindiMi: true },
];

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
  alisverisEkle: (ad: string) => void;
  eksikleriAlisveriseAktar: (eksikMalzemeler: string[]) => number;
  alisverisDurumDegistir: (id: string) => void;
  alisverisSil: (id: string) => void;
  tamamlananlariTemizle: () => void;
  favoriDegistir: (tarifId: string) => void;
  ozelTarifEkle: (girdi: YeniTarifGirdisi) => Tarif;
};

const UygulamaContext = createContext<UygulamaContextDegeri | undefined>(undefined);

const normalizeEt = (metin: string) => metin.trim().toLocaleLowerCase('tr-TR');

export function UygulamaProvider({ children }: { children: ReactNode }) {
  const [alisverisListesi, setAlisverisListesi] =
    useState<AlisverisOgesi[]>(BASLANGIC_ALISVERIS);
  const [favoriTarifIds, setFavoriTarifIds] = useState<string[]>([]);
  const [ozelTarifler, setOzelTarifler] = useState<Tarif[]>([]);

  function alisverisEkle(ad: string) {
    const yeni: AlisverisOgesi = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      ad: ad.trim(),
      alindiMi: false,
    };
    setAlisverisListesi((onceki) => [yeni, ...onceki]);
  }

  function eksikleriAlisveriseAktar(eksikMalzemeler: string[]): number {
    const mevcutlar = new Set(alisverisListesi.map((oge) => normalizeEt(oge.ad)));
    const eklenecekler: AlisverisOgesi[] = [];

    eksikMalzemeler.forEach((malzeme, sira) => {
      const anahtar = normalizeEt(malzeme);
      if (anahtar && !mevcutlar.has(anahtar)) {
        mevcutlar.add(anahtar);
        eklenecekler.push({
          id: `${Date.now()}-${sira}-${Math.random().toString(36).slice(2, 6)}`,
          ad: malzeme.trim(),
          alindiMi: false,
        });
      }
    });

    if (eklenecekler.length > 0) {
      setAlisverisListesi((onceki) => [...eklenecekler, ...onceki]);
    }
    return eklenecekler.length;
  }

  function alisverisDurumDegistir(id: string) {
    setAlisverisListesi((onceki) =>
      onceki.map((oge) => (oge.id === id ? { ...oge, alindiMi: !oge.alindiMi } : oge))
    );
  }

  function alisverisSil(id: string) {
    setAlisverisListesi((onceki) => onceki.filter((oge) => oge.id !== id));
  }

  function tamamlananlariTemizle() {
    setAlisverisListesi((onceki) => onceki.filter((oge) => !oge.alindiMi));
  }

  function favoriDegistir(tarifId: string) {
    setFavoriTarifIds((onceki) =>
      onceki.includes(tarifId)
        ? onceki.filter((id) => id !== tarifId)
        : [...onceki, tarifId]
    );
  }

  function ozelTarifEkle(girdi: YeniTarifGirdisi): Tarif {
    const malzemeler = girdi.malzemelerMetni
      .split(',')
      .map((parca) => parca.trim())
      .filter(Boolean);

    const yeniTarif: Tarif = {
      id: `ozel-${Date.now()}`,
      ad: girdi.ad.trim(),
      kategori: girdi.kategori,
      gorselUrl: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
      malzemeler,
      yapilis: girdi.yapilis.trim(),
    };

    setOzelTarifler((onceki) => [yeniTarif, ...onceki]);
    return yeniTarif;
  }

  return (
    <UygulamaContext.Provider
      value={{
        alisverisListesi,
        favoriTarifIds,
        ozelTarifler,
        alisverisEkle,
        eksikleriAlisveriseAktar,
        alisverisDurumDegistir,
        alisverisSil,
        tamamlananlariTemizle,
        favoriDegistir,
        ozelTarifEkle,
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
