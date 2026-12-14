// Son kullanma tarihinden 1 gün önce sabah 09:00'da telefona hatırlatma bildirimi gönderir
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { Malzeme } from '../types';
import { kalanGun } from '../utils/tarih';

// iOS aynı anda en fazla 64 bildirim planlamaya izin verir
const EN_FAZLA_BILDIRIM = 60;

// Uygulama açıkken de bildirim üstte görünsün
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

// Kilerdeki malzemelere göre bildirimleri baştan planlar. Bildirim izni verilmediyse hiçbir şey yapmaz.
export async function sktBildirimleriniPlanla(malzemeler: Malzeme[]): Promise<void> {
  if (Platform.OS === 'web') return;

  const izin = await Notifications.requestPermissionsAsync();
  if (!izin.granted) return;

  await Notifications.cancelAllScheduledNotificationsAsync();

  const yaklasanlar = malzemeler
    .filter((m) => m.sonKullanmaTarihi && kalanGun(m.sonKullanmaTarihi) >= 1)
    .slice(0, EN_FAZLA_BILDIRIM);

  for (const malzeme of yaklasanlar) {
    const [yil, ay, gun] = String(malzeme.sonKullanmaTarihi).split('-').map(Number);
    const bildirimZamani = new Date(yil, ay - 1, gun - 1, 9, 0, 0);
    if (bildirimZamani.getTime() <= Date.now()) continue;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: `${malzeme.ad} yarın bitiyor`,
        body: 'Bozulmadan önce bir tarifte değerlendirmeye ne dersin?',
      },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: bildirimZamani },
    });
  }
}

// Çıkış yapılınca önceki kullanıcının bildirimleri silinir
export async function bildirimleriTemizle(): Promise<void> {
  if (Platform.OS === 'web') return;
  await Notifications.cancelAllScheduledNotificationsAsync();
}
