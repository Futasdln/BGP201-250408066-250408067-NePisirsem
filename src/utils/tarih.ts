// "2026-12-10" biçimindeki tarihe bugünden kaç gün kaldığını verir (geçmişse eksi)
export function kalanGun(tarih: string): number {
  const [yil, ay, gun] = tarih.split('-').map(Number);
  const hedef = new Date(yil, ay - 1, gun);
  const bugun = new Date();
  bugun.setHours(0, 0, 0, 0);
  return Math.round((hedef.getTime() - bugun.getTime()) / (1000 * 60 * 60 * 24));
}
