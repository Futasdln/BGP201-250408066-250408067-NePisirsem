// Renk paleti logodan alındı (Açık ve Koyu Tema)
export type TemaRenkleri = {
  anaRenk: string;
  anaRenkAcik: string;
  ikincil: string;
  ikincilAcik: string;
  arkaPlan: string;
  kart: string;
  girdiArkaPlan: string;
  kenarlik: string;
  yazi: string;
  soluk: string;
  beyaz: string;
  hata: string;
  basari: string;
  uyari: string;
};

export const RENKLER: TemaRenkleri = {
  anaRenk: '#F4733D',
  anaRenkAcik: '#FFF0E8',
  ikincil: '#335D76',
  ikincilAcik: '#EBF2F6',
  arkaPlan: '#FAF8F6',
  kart: '#FFFFFF',
  girdiArkaPlan: '#F7F5F2',
  kenarlik: '#E8E4DF',
  yazi: '#1E3342',
  soluk: '#6B8291',
  beyaz: '#FFFFFF',
  hata: '#E53E3E',
  basari: '#2E9D68',
  uyari: '#D98A06',
};

export const KOYU_RENKLER: TemaRenkleri = {
  anaRenk: '#FF824D',
  anaRenkAcik: '#3B2219',
  ikincil: '#6DA5C7',
  ikincilAcik: '#1E2D38',
  arkaPlan: '#121619',
  kart: '#1E252B',
  girdiArkaPlan: '#181E24',
  kenarlik: '#2F3840',
  yazi: '#F7F8FA',
  soluk: '#94A3B8',
  beyaz: '#FFFFFF',
  hata: '#FC8181',
  basari: '#68D391',
  uyari: '#F6AD55',
};

export const YAZI_BOYUTLARI = {
  kucuk: 12,
  normal: 16,
  altBaslik: 18,
  baslik: 24,
};

export const BOSLUKLAR = {
  kucuk: 8,
  orta: 16,
  buyuk: 24,
};

export const KOSE_YARICAPI = 12;
export const TAM_YUVARLAK = 999;
