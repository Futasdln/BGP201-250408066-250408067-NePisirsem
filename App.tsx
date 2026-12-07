import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { PantryProvider } from './src/context/PantryContext';
import AppNavigator from './src/navigation/AppNavigator';

function Main() {
  const { isDarkMode } = useTheme();

  return (
    <>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppNavigator />
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <PantryProvider>
          <Main />
        </PantryProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
