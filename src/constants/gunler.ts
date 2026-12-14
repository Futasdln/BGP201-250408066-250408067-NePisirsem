export const GUNLER = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];

// JavaScript haftayı Pazar=0 ile başlatır, biz Pazartesi=0 kullanıyoruz
export function bugunNo(): number {
  return (new Date().getDay() + 6) % 7;
}
