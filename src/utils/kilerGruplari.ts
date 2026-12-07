import { Malzeme } from '../types';
import { kalanGun } from './tarih';

export type KilerGrubu = {
  baslik: string;
  data: Malzeme[]; // SectionList bu alanın adının "data" olmasını istiyor
};

const YAKIN_GUN_SINIRI = 3;

export function kileriGrupla(malzemeler: Malzeme[]): KilerGrubu[] {
  const gecmis: Malzeme[] = [];
  const yakin: Malzeme[] = [];
  const zamaniVar: Malzeme[] = [];
  const tarihsiz: Malzeme[] = [];

  malzemeler.forEach((malzeme) => {
    if (!malzeme.sonKullanmaTarihi) {
      tarihsiz.push(malzeme);
      return;
    }
    const gun = kalanGun(malzeme.sonKullanmaTarihi);
    if (gun < 0) gecmis.push(malzeme);
    else if (gun <= YAKIN_GUN_SINIRI) yakin.push(malzeme);
    else zamaniVar.push(malzeme);
  });

  const gruplar = [
    { baslik: 'Tarihi geçmiş', data: gecmis },
    { baslik: 'Yakında bitecek', data: yakin },
    { baslik: 'Daha zamanı var', data: zamaniVar },
    { baslik: 'Tarihi yok', data: tarihsiz },
  ];
  return gruplar.filter((grup) => grup.data.length > 0);
}
