import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { usePantry } from '../context/PantryContext';
import { CustomInput } from '../components/CustomInput';
import { CustomButton } from '../components/CustomButton';
import { ShoppingItemRow } from '../components/ShoppingItemRow';
import { EmptyState } from '../components/EmptyState';
import { validateShoppingItemForm } from '../utils/validation';

export default function ShoppingListScreen() {
  const { colors, spacing, fontSizes, borderRadius, shadows } = useTheme();
  const {
    shoppingItems,
    addShoppingItem,
    toggleShoppingItem,
    deleteShoppingItem,
    clearCompletedShopping,
  } = usePantry();

  const [newItemName, setNewItemName] = useState('');
  const [nameError, setNameError] = useState<string | undefined>(undefined);

  const handleAddItem = () => {
    Keyboard.dismiss();
    const result = validateShoppingItemForm(newItemName);
    if (!result.isValid) {
      setNameError(result.errors.name);
      return;
    }
    setNameError(undefined);
    addShoppingItem(newItemName);
    setNewItemName('');
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <FlatList
        data={shoppingItems}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <ShoppingItemRow
            item={item}
            onToggle={toggleShoppingItem}
            onDelete={deleteShoppingItem}
          />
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
              <Text style={[styles.title, { color: colors.text, fontSize: fontSizes.subtitle, marginBottom: spacing.sm }]}>
                Alışveriş Listem 🛒
              </Text>
              <CustomInput
                placeholder="Listeye özel ürün ekle (Örn: Süt)"
                value={newItemName}
                onChangeText={(text) => {
                  setNewItemName(text);
                  if (nameError) setNameError(undefined);
                }}
                returnKeyType="done"
                onSubmitEditing={handleAddItem}
                error={nameError}
              />
              <CustomButton
                title="+ Listeye Ekle"
                onPress={handleAddItem}
              />
            </View>

            <View style={[styles.actionsRow, { marginTop: spacing.md }]}>
              <Text style={[styles.actionsLabel, { color: colors.textSecondary, fontSize: fontSizes.bodySmall }]}>
                ALINACAKLAR ({shoppingItems.filter((i) => !i.isCompleted).length} / {shoppingItems.length})
              </Text>
              <CustomButton
                title="Tamamlananları Sil"
                onPress={clearCompletedShopping}
                variant="outline"
                size="small"
              />
            </View>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon="🎉"
            title="Listeniz Tertemiz!"
            description="Eksik malzemeniz kalmadı ya da henüz bir tariften malzeme eklemediniz."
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
  title: {
    fontWeight: '700',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actionsLabel: {
    fontWeight: '700',
  },
});
