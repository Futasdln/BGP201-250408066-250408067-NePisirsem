import { useEffect, useState } from 'react';
import { metniCevir } from '../services/ceviri';
import { Tarif } from '../types';
import { malzemeTr, yemekAdiTr } from '../utils/ceviri';
import { adimlaraBol } from '../utils/metin';

export type TurkceTarif = { ad: string; malzemeler: string[]; adimlar: string[] };

// Sözlükte bulunanlar anında, kalanlar çeviri servisiyle Türkçeye çevrilir. Kendi tariflerimiz zaten Türkçe.
export function useTarifCevirisi(tarif: Tarif | null, ozelMi: boolean): TurkceTarif | null {
  const [turkce, setTurkce] = useState<TurkceTarif | null>(null);

  useEffect(() => {
    setTurkce(null);
    if (!tarif || ozelMi) return;
    let iptal = false;
    (async () => {
      const ad = yemekAdiTr(tarif.ad) ?? (await metniCevir(tarif.ad));
      const malzemeler = await Promise.all(tarif.malzemeler.map(async (m) => malzemeTr(m) ?? (await metniCevir(m))));
      const adimlar = await Promise.all(adimlaraBol(tarif.yapilis).map((adim) => metniCevir(adim)));
      if (!iptal) setTurkce({ ad, malzemeler, adimlar });
    })();
    return () => {
      iptal = true;
    };
  }, [tarif, ozelMi]);

  return turkce;
}
