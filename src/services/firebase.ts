import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// .env boşsa uygulama açılışta çökmesin diye yedek değer kullanılır, giriş sırasında hata mesajı gösterilir
const EKSIK = 'eksik';

const firebaseAyarlari = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || EKSIK,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || EKSIK,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || EKSIK,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || EKSIK,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || EKSIK,
};

const uygulama = initializeApp(firebaseAyarlari);

// Oturum telefonda saklanır, uygulama kapanıp açılınca kullanıcı çıkış yapmış olmaz
export const auth = initializeAuth(uygulama, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(uygulama);
