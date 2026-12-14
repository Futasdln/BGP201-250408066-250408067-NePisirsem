export type GirisHatalari = {
  email?: string;
  sifre?: string;
};

export type KayitHatalari = GirisHatalari & {
  ad?: string;
  sifreTekrar?: string;
};

export type MalzemeHatalari = {
  ad?: string;
  miktar?: string;
  sonKullanmaTarihi?: string;
};

export type AlisverisHatalari = {
  ad?: string;
};

export type TarifHatalari = {
  ad?: string;
  malzemeler?: string;
  yapilis?: string;
};

const EMAIL_KALIBI = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TARIH_KALIBI = /^\d{4}-\d{2}-\d{2}$/;
const EN_AZ_SIFRE = 6;

function emailKontrol(email: string): string | undefined {
  if (!email.trim()) return 'E-posta boş bırakılamaz.';
  if (!EMAIL_KALIBI.test(email.trim())) return 'Geçerli bir e-posta girin.';
  return undefined;
}

function sifreKontrol(sifre: string): string | undefined {
  if (!sifre) return 'Şifre boş bırakılamaz.';
  if (sifre.length < EN_AZ_SIFRE) return `Şifre en az ${EN_AZ_SIFRE} karakter olmalı.`;
  return undefined;
}

function tarihKontrol(tarih: string): string | undefined {
  if (!TARIH_KALIBI.test(tarih)) return 'Tarihi YYYY-AA-GG biçiminde yazın.';

  const [yil, ay, gun] = tarih.split('-').map(Number);
  const girilen = new Date(yil, ay - 1, gun);
  // 2026-02-30 gibi olmayan tarihler başka güne kayar, onu yakalıyoruz
  if (girilen.getMonth() !== ay - 1 || girilen.getDate() !== gun) {
    return 'Böyle bir tarih yok.';
  }

  const bugun = new Date();
  bugun.setHours(0, 0, 0, 0);
  if (girilen < bugun) return 'Son kullanma tarihi geçmiş olamaz.';
  return undefined;
}

export function girisFormunuDogrula(email: string, sifre: string): GirisHatalari {
  return {
    email: emailKontrol(email),
    sifre: sifreKontrol(sifre),
  };
}

export function kayitFormunuDogrula(
  ad: string,
  email: string,
  sifre: string,
  sifreTekrar: string
): KayitHatalari {
  let sifreTekrarHatasi: string | undefined;
  if (!sifreTekrar) {
    sifreTekrarHatasi = 'Şifreyi tekrar yazın.';
  } else if (sifre !== sifreTekrar) {
    sifreTekrarHatasi = 'Şifreler eşleşmiyor.';
  }

  return {
    ad: ad.trim() ? undefined : 'Ad soyad boş bırakılamaz.',
    email: emailKontrol(email),
    sifre: sifreKontrol(sifre),
    sifreTekrar: sifreTekrarHatasi,
  };
}

export function malzemeFormunuDogrula(
  ad: string,
  miktar: string,
  sonKullanmaTarihi: string
): MalzemeHatalari {
  return {
    ad: ad.trim() ? undefined : 'Malzeme adı boş bırakılamaz.',
    miktar: miktar.trim() ? undefined : 'Miktar boş bırakılamaz.',
    sonKullanmaTarihi: sonKullanmaTarihi ? tarihKontrol(sonKullanmaTarihi) : undefined,
  };
}

export function alisverisFormunuDogrula(ad: string): AlisverisHatalari {
  if (!ad.trim()) return { ad: 'Ürün adı boş bırakılamaz.' };
  if (ad.trim().length < 2) return { ad: 'Ürün adı en az 2 karakter olmalıdır.' };
  return {};
}

export function tarifFormunuDogrula(
  ad: string,
  malzemelerMetni: string,
  yapilis: string
): TarifHatalari {
  return {
    ad:
      !ad.trim()
        ? 'Tarif adı boş bırakılamaz.'
        : ad.trim().length < 3
        ? 'Tarif adı en az 3 karakter olmalıdır.'
        : undefined,
    malzemeler: malzemelerMetni.trim()
      ? undefined
      : 'En az bir malzeme giriniz (virgülle ayırabilirsiniz).',
    yapilis:
      !yapilis.trim()
        ? 'Yapılış adımları boş bırakılamaz.'
        : yapilis.trim().length < 10
        ? 'Lütfen en az 10 karakterlik yapılış açıklaması giriniz.'
        : undefined,
  };
}

export function hataVarMi(hatalar: object): boolean {
  return Object.values(hatalar).some((hata) => hata !== undefined);
}

export const MESAJ_EN_FAZLA = 300;

// Mesaj geçerliyse undefined, değilse hata metni döner
export function mesajiDogrula(metin: string): string | undefined {
  if (!metin.trim()) return 'Boş mesaj gönderilemez.';
  if (metin.length > MESAJ_EN_FAZLA) return `Mesaj en fazla ${MESAJ_EN_FAZLA} karakter olabilir.`;
  return undefined;
}
