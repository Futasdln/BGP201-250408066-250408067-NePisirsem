import { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { BOSLUKLAR } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

type FormAlaniProps = {
  children: ReactNode;
  ortala?: boolean;
};

export default function FormAlani({ children, ortala = true }: FormAlaniProps) {
  const { renkler } = useTheme();

  return (
    <KeyboardAvoidingView
      style={[styles.kapsayici, { backgroundColor: renkler.arkaPlan }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={[styles.icerik, !ortala && styles.ustten]} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  ustten: {
    justifyContent: 'flex-start',
  },
  kapsayici: {
    flex: 1,
  },
  icerik: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: BOSLUKLAR.buyuk,
  },
});
