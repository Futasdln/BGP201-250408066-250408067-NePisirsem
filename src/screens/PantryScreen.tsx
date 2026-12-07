import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { TabParamList } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { usePantry } from '../context/PantryContext';
import { CustomInput, CustomInputRef } from '../components/CustomInput';
import { CustomButton } from '../components/CustomButton';
import { PantryItemRow } from '../components/PantryItemRow';
import { CategoryChip } from '../components/CategoryChip';
import { EmptyState } from '../components/EmptyState';
import { validatePantryForm } from '../utils/validation';

const PANTRY_CATEGORIES = ['Genel', 'Sebze', 'Et & Tavuk', 'Kuru Gıda', 'Soslar'];

export default function PantryScreen() {
  const navigation = useNavigation<BottomTabNavigationProp<TabParamList>>();
  const { colors, spacing, fontSizes, borderRadius, shadows } = useTheme();
  const { pantryItems, addPantryItem, deletePantryItem } = usePantry();
  const amountInputRef = useRef<CustomInputRef>(null);

  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Genel');
  const [errors, setErrors] = useState<{ name?: string; amount?: string }>({});

  const handleAddItem = () => {
    Keyboard.dismiss();
    const result = validatePantryForm(name, amount);
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    addPantryItem(name, amount, selectedCategory);
    setName('');
    setAmount('');
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <FlatList
        data={pantryItems}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <PantryItemRow item={item} onDelete={deletePantryItem} />
        )}
        contentContainerStyle={{ padding: spacing.md }}
        ListHeaderComponent={
          <View style={{ marginBottom: spacing.md }}>
            <View
              style={[
                styles.addCard,
                shadows.sm,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  borderRadius: borderRadius.lg,
                  padding: spacing.md,
                },
              ]}
            >
              <Text style={[styles.addTitle, { color: colors.text, fontSize: fontSizes.subtitle, marginBottom: spacing.sm }]}>
                Kilere Malzeme Ekle 🥫
              </Text>
              <CustomInput
                placeholder="Malzeme Adı (Örn: Domates)"
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                returnKeyType="next"
                onSubmitEditing={() => amountInputRef.current?.focus()}
                error={errors.name}
              />
              <CustomInput
                ref={amountInputRef}
                placeholder="Miktar (Örn: 2 Adet, 500g)"
                value={amount}
                onChangeText={(text) => {
                  setAmount(text);
                  if (errors.amount) setErrors((prev) => ({ ...prev, amount: undefined }));
                }}
                returnKeyType="done"
                onSubmitEditing={handleAddItem}
                error={errors.amount}
              />

              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={PANTRY_CATEGORIES}
                keyExtractor={(cat) => cat}
                style={{ marginBottom: spacing.md }}
                renderItem={({ item }) => (
                  <CategoryChip
                    label={item}
                    isSelected={selectedCategory === item}
                    onPress={() => setSelectedCategory(item)}
                  />
                )}
              />

              <CustomButton
                title="+ Malzemeyi Ekle"
                onPress={handleAddItem}
                variant="primary"
              />
            </View>

            <View style={[styles.summaryRow, { marginTop: spacing.md, marginBottom: spacing.xs }]}>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary, fontSize: fontSizes.bodySmall }]}>
                MEVCUT MALZEMELER ({pantryItems.length})
              </Text>
              <CustomButton
                title="Tarif Eşleştir ⚡"
                onPress={() => navigation.navigate('SearchTab')}
                variant="secondary"
                size="small"
              />
            </View>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon="🧊"
            title="Kileriniz Henüz Boş"
            description="Yukarıdaki formu kullanarak evinizdeki mevcut malzemeleri ekleyin."
          />
        }
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  addCard: {
    borderWidth: 1,
  },
  addTitle: {
    fontWeight: '700',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontWeight: '700',
  },
});
