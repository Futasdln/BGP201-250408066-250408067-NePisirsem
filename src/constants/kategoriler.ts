// API kategorileri İngilizce gönderiyor
export const KATEGORI_ADLARI: Record<string, string> = {
  Beef: 'Dana Eti',
  Breakfast: 'Kahvaltı',
  Chicken: 'Tavuk',
  Dessert: 'Tatlı',
  Goat: 'Keçi Eti',
  Lamb: 'Kuzu Eti',
  Miscellaneous: 'Karışık',
  Pasta: 'Makarna',
  Pork: 'Domuz Eti',
  Seafood: 'Deniz Ürünü',
  Side: 'Yan Yemek',
  Starter: 'Başlangıç',
  Vegan: 'Vegan',
  Vegetarian: 'Vejetaryen',
};

export function kategoriAdi(kategori: string): string {
  return KATEGORI_ADLARI[kategori] ?? kategori;
}
