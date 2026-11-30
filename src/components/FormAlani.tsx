import { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { BOSLUKLAR, RENKLER } from '../constants/theme';

type FormAlaniProps = {
  children: ReactNode;
};

export default function FormAlani({ children }: FormAlaniProps) {
  return (
    <KeyboardAvoidingView
      style={styles.kapsayici}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.icerik} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    backgroundColor: RENKLER.arkaPlan,
  },
  icerik: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: BOSLUKLAR.buyuk,
  },
});
