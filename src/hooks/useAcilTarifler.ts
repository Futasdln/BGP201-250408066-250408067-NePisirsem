import { useEffect, useState } from 'react';
import { malzemeyeGoreGetir } from '../services/tarifler';
import { Malzeme, Tarif } from '../types';
import { acilMalzemeler, ingilizceKarsilik } from '../utils/eslesme';

// Kilerde en yakın tarihte bitecek malzemeyi ve onunla yapılabilecek tarifleri verir
export function useAcilTarifler(kiler: Malzeme[]) {
  const [tarifler, setTarifler] = useState<Tarif[]>([]);
  const malzeme = acilMalzemeler(kiler)[0] ?? null;
  const malzemeAdi = malzeme ? malzeme.ad : null;

  useEffect(() => {
    if (!malzemeAdi) {
      setTarifler([]);
      return;
    }
    let gecerli = true;
    malzemeyeGoreGetir(ingilizceKarsilik(malzemeAdi))
      .then((sonuc) => {
        if (gecerli) setTarifler(sonuc);
      })
      .catch(() => {
        if (gecerli) setTarifler([]);
      });
    return () => {
      gecerli = false;
    };
  }, [malzemeAdi]);

  return { malzeme, tarifler };
}
