import { Malzeme } from '../types';

export type SekmeParametreleri = {
  Tarifler: undefined;
  Kiler: undefined;
  Alisveris: undefined;
  Sohbet: undefined;
  Profil: undefined;
};

export type StackParametreleri = {
  AnaSekmeler: undefined;
  Giris: undefined;
  Kayit: undefined;
  MalzemeEkle: { malzeme?: Malzeme } | undefined;
  Favoriler: undefined;
  Plan: undefined;
  TarifEkle: undefined;
  TarifDetay: { tarifId: string };
};
