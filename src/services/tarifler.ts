import { ApiYemek, Tarif } from '../types';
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
    gorselUrl: yemek.strMealThumb ?? '',
    malzemeler: malzemeleriTopla(yemek),
    yapilis: yemek.strInstructions ?? '',
  };
}

export async function tarifAra(aramaMetni: string): Promise<Tarif[]> {
  const veri = await apiIstegi(`search.php?s=${encodeURIComponent(aramaMetni)}`);
  return (veri.meals ?? []).map(tarifeCevir);
}

export async function tarifGetir(id: string): Promise<Tarif | null> {
  const veri = await apiIstegi(`lookup.php?i=${encodeURIComponent(id)}`);
  return veri.meals ? tarifeCevir(veri.meals[0]) : null;
}
