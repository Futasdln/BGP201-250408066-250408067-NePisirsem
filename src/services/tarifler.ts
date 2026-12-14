import { ApiYemek, Tarif } from '../types';
import { aramayiIngilizceyeCevir } from '../utils/ceviri';
import { ayNo, haftaNo } from '../utils/tarih';
import { apiIstegi } from './api';

// API malzemeleri 20 ayrı alanda veriyor, dolu olanları bir listeye topluyoruz
function malzemeleriTopla(yemek: ApiYemek): string[] {
  const malzemeler: string[] = [];
  for (let sira = 1; sira <= 20; sira++) {
    const malzeme = yemek[`strIngredient${sira}`];
    if (malzeme && malzeme.trim()) {
      malzemeler.push(malzeme.trim());
    }
  }
  return malzemeler;
}

function tarifeCevir(yemek: ApiYemek): Tarif {
  return {
    id: yemek.idMeal,
    ad: yemek.strMeal,
    kategori: yemek.strCategory ?? 'Diğer',
    bolge: yemek.strArea ?? 'Diğer',
    gorselUrl: yemek.strMealThumb ?? '',
    malzemeler: malzemeleriTopla(yemek),
    yapilis: yemek.strInstructions ?? '',
  };
}

export async function tarifAra(aramaMetni: string): Promise<Tarif[]> {
  const veri = await apiIstegi(`search.php?s=${encodeURIComponent(aramayiIngilizceyeCevir(aramaMetni))}`);
  return (veri.meals ?? []).map(tarifeCevir);
}

export async function tarifGetir(id: string): Promise<Tarif | null> {
  const veri = await apiIstegi(`lookup.php?i=${encodeURIComponent(id)}`);
  return veri.meals ? tarifeCevir(veri.meals[0]) : null;
}

// Her yöre için ilk istekte tarifler indirilir, sonra bellekten gelir
const bolgeOnbellegi = new Map<string, Tarif[]>();

// Yöre listesi yalnızca ad ve resim verir; malzemeler için her tarif ayrıca istenir
export async function bolgeyeGoreGetir(bolge: string): Promise<Tarif[]> {
  const onbellektekiler = bolgeOnbellegi.get(bolge);
  if (onbellektekiler) return onbellektekiler;

  const liste = await apiIstegi(`filter.php?a=${encodeURIComponent(bolge)}`);
  const ilkTarifler = (liste.meals ?? []).slice(0, 15);
  const tarifler = await Promise.all(ilkTarifler.map((yemek) => tarifGetir(yemek.idMeal)));
  const sonuc = tarifler.filter((tarif): tarif is Tarif => tarif !== null);

  bolgeOnbellegi.set(bolge, sonuc);
  return sonuc;
}

// Haftanın ve ayın tarifi Türk mutfağından tarihe göre seçilir, herkeste aynı çıkar
export async function secilenTarifleriGetir(): Promise<{ haftanin: Tarif | null; ayin: Tarif | null }> {
  const liste = await apiIstegi('filter.php?a=Turkish');
  const yemekler = liste.meals ?? [];
  if (yemekler.length < 2) return { haftanin: null, ayin: null };

  const bugun = new Date();
  const haftaSirasi = haftaNo(bugun) % yemekler.length;
  let aySirasi = (ayNo(bugun) * 7) % yemekler.length;
  if (aySirasi === haftaSirasi) aySirasi = (aySirasi + 1) % yemekler.length;

  const [haftanin, ayin] = await Promise.all([
    tarifGetir(yemekler[haftaSirasi].idMeal),
    tarifGetir(yemekler[aySirasi].idMeal),
  ]);
  return { haftanin, ayin };
}

// Verilen (İngilizce) malzemeyi kullanan ilk birkaç tarifi getirir
export async function malzemeyeGoreGetir(malzeme: string): Promise<Tarif[]> {
  const liste = await apiIstegi(`filter.php?i=${encodeURIComponent(malzeme.replace(/ /g, "_"))}`);
  const ilkTarifler = (liste.meals ?? []).slice(0, 4);
  const tarifler = await Promise.all(ilkTarifler.map((yemek) => tarifGetir(yemek.idMeal)));
  return tarifler.filter((tarif): tarif is Tarif => tarif !== null);
}
