import { Fraunces_600SemiBold, Fraunces_700Bold, useFonts } from '@expo-google-fonts/fraunces';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/context/AuthContext';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { UygulamaProvider } from './src/context/UygulamaContext';
import AppNavigator from './src/navigation/AppNavigator';

function AnaUygulama() {
  const { koyuMod } = useTheme();

  return (
    <>
      <AppNavigator />
      <StatusBar style={koyuMod ? 'light' : 'dark'} />
    </>
  );
}

export default function App() {
  const [yazilarHazir] = useFonts({ Fraunces_600SemiBold, Fraunces_700Bold });

  // Yazı tipi yüklenene kadar boş ekran gösterilir, yazı türü sıçraması olmaz
  if (!yazilarHazir) return null;

  return (
    <ThemeProvider>
      <AuthProvider>
        <UygulamaProvider>
          <AnaUygulama />
        </UygulamaProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
