// Uygulamada kullanılan veri modelleri.
// Backend ve frontend bu tiplere göre çalışır.

export type Kullanici = {
  uid: string;
  email: string;
  ad: string;
};

// Kilerdeki bir malzeme
export type Malzeme = {
  id: string;
  ad: string;
  miktar: string;
  sonKullanmaTarihi?: string; // örnek: "2026-12-01"
};

export type Tarif = {
  id: string;
  ad: string;
  kategori: string;
  gorselUrl: string;
  malzemeler: string[];
  yapilis: string;
};

export type AlisverisOgesi = {
  id: string;
  ad: string;
  alindiMi: boolean;
};
