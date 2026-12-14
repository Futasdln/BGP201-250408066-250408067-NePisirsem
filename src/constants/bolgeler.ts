// TheMealDB yemekleri mutfaklarına (yöre) göre ayırıyor. Burada yalnızca tarif dönen yöreler var.
export type Bolge = {
  api: string; // API'nin kullandığı ad
  ad: string;
  bayrak: string;
};

export const BOLGELER: Bolge[] = [
  { api: 'Turkish', ad: 'Türk', bayrak: '🇹🇷' },
  { api: 'Italian', ad: 'İtalyan', bayrak: '🇮🇹' },
  { api: 'Greek', ad: 'Yunan', bayrak: '🇬🇷' },
  { api: 'Spanish', ad: 'İspanyol', bayrak: '🇪🇸' },
  { api: 'Syrian', ad: 'Suriye', bayrak: '🇸🇾' },
  { api: 'Egyptian', ad: 'Mısır', bayrak: '🇪🇬' },
  { api: 'Moroccan', ad: 'Fas', bayrak: '🇲🇦' },
  { api: 'British', ad: 'İngiliz', bayrak: '🇬🇧' },
  { api: 'Mexican', ad: 'Meksika', bayrak: '🇲🇽' },
  { api: 'Chinese', ad: 'Çin', bayrak: '🇨🇳' },
  { api: 'Japanese', ad: 'Japon', bayrak: '🇯🇵' },
  { api: 'Thai', ad: 'Tayland', bayrak: '🇹🇭' },
];

export function bolgeAdi(api: string): string {
  const bolge = BOLGELER.find((b) => b.api === api);
  return bolge ? `${bolge.bayrak} ${bolge.ad} Mutfağı` : api;
}
