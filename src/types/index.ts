export type Kullanici = {
  uid: string;
  email: string;
  ad: string;
};

export type Malzeme = {
  id: string;
  ad: string;
  miktar: string;
  sonKullanmaTarihi?: string;
};

export type Tarif = {
  id: string;
  ad: string;
  kategori: string;
  bolge: string;
  gorselUrl: string;
  malzemeler: string[];
  yapilis: string;
};

export type ApiYemek = {
  idMeal: string;
  strMeal: string;
  strCategory: string | null;
  strArea: string | null;
  strMealThumb: string | null;
  strInstructions: string | null;
  [alanAdi: string]: string | null | undefined;
};

export type ApiYanit = {
  meals: ApiYemek[] | null;
};

export type AlisverisOgesi = {
  id: string;
  ad: string;
  alindiMi: boolean;
};

export type Mesaj = {
  id: string;
  uid: string;
  ad: string;
  metin: string;
  zaman: number; // milisaniye
};

// Haftalık plandaki bir gün (gun: 0 = Pazartesi ... 6 = Pazar)
export type PlanOgesi = {
  gun: number;
  tarifId: string;
  tarifAd: string;
  gorselUrl: string;
};
