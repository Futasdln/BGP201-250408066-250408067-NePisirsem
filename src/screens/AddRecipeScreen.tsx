import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  Alert,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { usePantry } from '../context/PantryContext';
import { CustomInput, CustomInputRef } from '../components/CustomInput';
import { CustomButton } from '../components/CustomButton';
import { CategoryChip } from '../components/CategoryChip';
import { validateRecipeForm } from '../utils/validation';

type Props = NativeStackScreenProps<RootStackParamList, 'AddRecipe'>;

const RECIPE_CATEGORIES = ['Kahvaltı', 'Çorba', 'Tavuk', 'Makarna', 'Sebze', 'Tatlı'];
const DIFFICULTIES: Array<'Kolay' | 'Orta' | 'Zor'> = ['Kolay', 'Orta', 'Zor'];

export default function AddRecipeScreen({ navigation }: Props) {
  const { colors, spacing, fontSizes, borderRadius, shadows } = useTheme();
  const { addCustomRecipe } = usePantry();

  const areaRef = useRef<CustomInputRef>(null);
  const prepRef = useRef<CustomInputRef>(null);
  const ingredientsRef = useRef<CustomInputRef>(null);
  const instructionsRef = useRef<CustomInputRef>(null);

  const [title, setTitle] = useState('');
  const [area, setArea] = useState('Türk');
  const [prepMinutes, setPrepMinutes] = useState('20');
  const [category, setCategory] = useState('Tavuk');
  const [difficulty, setDifficulty] = useState<'Kolay' | 'Orta' | 'Zor'>('Kolay');
  const [ingredientsText, setIngredientsText] = useState('');
  const [instructions, setInstructions] = useState('');
  const [errors, setErrors] = useState<{
    title?: string;
    ingredients?: string;
    instructions?: string;
    prepMinutes?: string;
  }>({});

  const handleSave = () => {
    Keyboard.dismiss();
    const result = validateRecipeForm(title, ingredientsText, instructions, prepMinutes);
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    const created = addCustomRecipe({
      title,
      category,
      area,
      difficulty,
      prepMinutes: Number(prepMinutes),
      servings: 4,
      ingredientsText,
      instructions,
    });

    Alert.alert('Tarif Eklendi! 🍲', `"${created.title}" tarif defterinize kaydedildi.`, [
      {
        text: 'Tarifi Gör',
        onPress: () =>
          navigation.replace('RecipeDetail', {
            recipeId: created.id,
            recipeTitle: created.title,
            recipeThumbnail: created.thumbnail,
          }),
      },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={{ padding: spacing.md }}
        keyboardShouldPersistTaps="handled"
      >
        <View
          style={[
            styles.card,
            shadows.sm,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              borderRadius: borderRadius.lg,
              padding: spacing.lg,
            },
          ]}
        >
          <Text style={[styles.heading, { color: colors.secondary, fontSize: fontSizes.title }]}>
            Kendi Tarifini Paylaş ✍️
          </Text>
          <Text style={[styles.subheading, { color: colors.textSecondary, fontSize: fontSizes.caption, marginBottom: spacing.md }]}>
            Eklediğiniz tarifler ana sayfada ve kiler eşleşmelerinde görünür.
          </Text>

          <CustomInput
            label="Tarif Adı"
            placeholder="Örn: Fırında Sebzeli Tavuk"
            value={title}
            onChangeText={(val) => {
              setTitle(val);
              if (errors.title) setErrors((p) => ({ ...p, title: undefined }));
            }}
            returnKeyType="next"
            onSubmitEditing={() => areaRef.current?.focus()}
            error={errors.title}
          />

          <CustomInput
            ref={areaRef}
            label="Mutfak / Yöre"
            placeholder="Örn: Türk, İtalyan"
            value={area}
            onChangeText={setArea}
            returnKeyType="next"
            onSubmitEditing={() => prepRef.current?.focus()}
          />

          <CustomInput
            ref={prepRef}
            label="Hazırlama Süresi (Dakika)"
            placeholder="20"
            value={prepMinutes}
            onChangeText={(val) => {
              setPrepMinutes(val);
              if (errors.prepMinutes) setErrors((p) => ({ ...p, prepMinutes: undefined }));
            }}
            keyboardType="numeric"
            returnKeyType="next"
            onSubmitEditing={() => ingredientsRef.current?.focus()}
            error={errors.prepMinutes}
          />

          <Text style={[styles.chipLabel, { color: colors.textSecondary, fontSize: fontSizes.bodySmall }]}>
            Kategori
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: spacing.md }}>
            {RECIPE_CATEGORIES.map((cat) => (
              <CategoryChip
                key={cat}
                label={cat}
                isSelected={category === cat}
                onPress={() => setCategory(cat)}
              />
            ))}
          </ScrollView>

          <Text style={[styles.chipLabel, { color: colors.textSecondary, fontSize: fontSizes.bodySmall }]}>
            Zorluk Derecesi
          </Text>
          <View style={[styles.chipRow, { marginBottom: spacing.md }]}>
            {DIFFICULTIES.map((diff) => (
              <CategoryChip
                key={diff}
                label={diff}
                isSelected={difficulty === diff}
                onPress={() => setDifficulty(diff)}
              />
            ))}
          </View>

          <CustomInput
            ref={ingredientsRef}
            label="Malzemeler (Virgülle ayırın)"
            placeholder="Tavuk Göğsü, Sarımsak, Biber"
            value={ingredientsText}
            onChangeText={(val) => {
              setIngredientsText(val);
              if (errors.ingredients) setErrors((p) => ({ ...p, ingredients: undefined }));
            }}
            returnKeyType="next"
            onSubmitEditing={() => instructionsRef.current?.focus()}
            error={errors.ingredients}
          />

          <CustomInput
            ref={instructionsRef}
            label="Hazırlanış Adımları"
            placeholder="Malzemeleri doğrayıp soslayın ve fırında pişirin..."
            value={instructions}
            onChangeText={(val) => {
              setInstructions(val);
              if (errors.instructions) setErrors((p) => ({ ...p, instructions: undefined }));
            }}
            multiline
            numberOfLines={4}
            style={styles.multilineInput}
            error={errors.instructions}
          />

          <CustomButton
            title="Tarifi Kaydet 🍲"
            onPress={handleSave}
            variant="primary"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    borderWidth: 1,
  },
  heading: {
    fontWeight: '800',
  },
  subheading: {
    marginTop: 4,
  },
  chipLabel: {
    fontWeight: '600',
    marginBottom: 8,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  multilineInput: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
});
