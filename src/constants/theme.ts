// Renkler: krem kâğıt, kırmızı biber (ana renk), çini mavisi, safran ve zeytin yeşili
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
  anaRenk: '#C8442B',
  anaRenkAcik: '#F7E1D8',
  ikincil: '#1D5B79',
  ikincilAcik: '#DCE9EF',
  arkaPlan: '#F6EFE3',
  kart: '#FFFBF3',
  girdiArkaPlan: '#EFE6D6',
  kenarlik: '#E2D5BF',
  yazi: '#2B1D14',
  soluk: '#86705C',
  beyaz: '#FFFFFF',
  hata: '#B3261E',
  basari: '#4F7A3A',
  uyari: '#D99A1E',
};

// Gece mutfağı: koyu kahve zemin, sıcak tonlar
export const KOYU_RENKLER: TemaRenkleri = {
  anaRenk: '#E2634A',
  anaRenkAcik: '#3A211B',
  ikincil: '#6FB1CF',
  ikincilAcik: '#1B2D38',
  arkaPlan: '#17120E',
  kart: '#221B15',
  girdiArkaPlan: '#2A221A',
  kenarlik: '#3A2F25',
  yazi: '#F3E9DA',
  soluk: '#A8957F',
  beyaz: '#FFFFFF',
  hata: '#F08A80',
  basari: '#8DB66B',
  uyari: '#E8B04A',
};

export const YAZI_BOYUTLARI = {
  kucuk: 12,
  normal: 16,
  altBaslik: 18,
  baslik: 24,
  buyukBaslik: 32,
};

// Başlıklarda kullanılan serif yazı tipi (App.tsx içinde yüklenir)
export const YAZI_TIPLERI = {
  baslik: 'Fraunces_700Bold',
  altBaslik: 'Fraunces_600SemiBold',
};

export const BOSLUKLAR = {
  kucuk: 8,
  orta: 16,
  buyuk: 24,
};

export const KOSE_YARICAPI = 14;
export const TAM_YUVARLAK = 999;

export const GOLGE = {
  shadowColor: '#5A3A1A',
  shadowOpacity: 0.14,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 6 },
  elevation: 4,
};
