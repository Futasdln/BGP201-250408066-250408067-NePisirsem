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
  gorselUrl: string;
  malzemeler: string[];
  yapilis: string;
};

export type ApiYemek = {
  idMeal: string;
  strMeal: string;
  strCategory: string | null;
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
