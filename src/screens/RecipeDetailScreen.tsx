import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Alert } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { usePantry } from '../context/PantryContext';
import { CustomButton } from '../components/CustomButton';
import { Badge } from '../components/Badge';

type Props = NativeStackScreenProps<RootStackParamList, 'RecipeDetail'>;

export default function RecipeDetailScreen({ route }: Props) {
  const { colors, spacing, fontSizes, borderRadius } = useTheme();
  const { getRecipeById, addMissingIngredients, favoriteRecipeIds, toggleFavoriteRecipe } = usePantry();
  const { recipeId, recipeTitle, recipeThumbnail } = route.params;
  const [addedToList, setAddedToList] = useState(false);

  const recipe = getRecipeById(recipeId);
  const ingredients = recipe?.ingredients ?? [];
  const totalTime = recipe ? recipe.preparationTimeMinutes + recipe.cookingTimeMinutes : 35;
  const servings = recipe?.servings ?? 4;
  const difficulty = recipe?.difficulty ?? 'Kolay';
  const instructions = recipe?.instructions ?? 'Hazırlanış adımları bulunamadı.';

  const missingIngredients = ingredients.filter((item) => !item.inPantry);
  const isFavorite = favoriteRecipeIds.includes(recipeId);

  const handleAddMissingToShoppingList = () => {
    const addedCount = addMissingIngredients(missingIngredients, recipeTitle);
    setAddedToList(true);
    Alert.alert(
      'Alışveriş Listesine Eklendi! 🛒',
      addedCount > 0
        ? `${addedCount} adet eksik malzeme alışveriş listenize eklendi.`
        : 'Eksik malzemeler zaten alışveriş listenizde bulunuyor.',
      [{ text: 'Tamam' }]
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <Image
        source={{
          uri: recipe?.thumbnail || recipeThumbnail || 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
        }}
        style={styles.bannerImage}
        resizeMode="cover"
      />

      <View style={[styles.contentCard, { backgroundColor: colors.surface, borderTopLeftRadius: borderRadius.xl, borderTopRightRadius: borderRadius.xl, padding: spacing.lg }]}>
        <View style={styles.titleRow}>
          <Text style={[styles.title, { color: colors.text, fontSize: fontSizes.title }]}>
            {recipe?.title || recipeTitle}
          </Text>
          <CustomButton
            title={isFavorite ? '★ Favori' : '☆ Favorile'}
            onPress={() => toggleFavoriteRecipe(recipeId)}
            variant={isFavorite ? 'secondary' : 'outline'}
            size="small"
          />
        </View>

        <View style={[styles.statsRow, { borderColor: colors.border, paddingVertical: spacing.md, marginVertical: spacing.md }]}>
          <View style={styles.statItem}>
            <Text style={{ fontSize: fontSizes.subtitle }}>⏱</Text>
            <Text style={[styles.statValue, { color: colors.text, fontSize: fontSizes.bodySmall }]}>{totalTime} dk</Text>
            <Text style={{ color: colors.textMuted, fontSize: fontSizes.caption }}>Süre</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={{ fontSize: fontSizes.subtitle }}>🍽</Text>
            <Text style={[styles.statValue, { color: colors.text, fontSize: fontSizes.bodySmall }]}>{servings} Kişilik</Text>
            <Text style={{ color: colors.textMuted, fontSize: fontSizes.caption }}>Porsiyon</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={{ fontSize: fontSizes.subtitle }}>🎯</Text>
            <Text style={[styles.statValue, { color: colors.text, fontSize: fontSizes.bodySmall }]}>{difficulty}</Text>
            <Text style={{ color: colors.textMuted, fontSize: fontSizes.caption }}>Zorluk</Text>
          </View>
        </View>

        <View style={{ marginBottom: spacing.lg }}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text, fontSize: fontSizes.subtitle }]}>
              Malzemeler ({ingredients.length})
            </Text>
            {missingIngredients.length > 0 && (
              <Badge
                label={`${missingIngredients.length} Eksik`}
                variant="warning"
              />
            )}
          </View>

          {ingredients.map((item, index) => (
            <View
              key={index}
              style={[
                styles.ingredientRow,
                {
                  borderBottomColor: colors.border,
                  paddingVertical: spacing.sm,
                },
              ]}
            >
              <Text style={[styles.ingredientText, { color: colors.text, fontSize: fontSizes.bodySmall }]}>
                • {item.name} ({item.measure})
              </Text>
              <Badge
                label={item.inPantry ? 'Evde Var' : 'Eksik'}
                variant={item.inPantry ? 'success' : 'warning'}
                icon={item.inPantry ? '✓' : '✕'}
              />
            </View>
          ))}

          {missingIngredients.length > 0 && (
            <CustomButton
              title={addedToList ? '✓ Listeye Eklendi' : 'Eksik Malzemeleri Alışveriş Listeme Ekle 🛒'}
              onPress={handleAddMissingToShoppingList}
              variant={addedToList ? 'secondary' : 'primary'}
              disabled={addedToList}
              style={{ marginTop: spacing.md }}
            />
          )}
        </View>

        <View style={{ marginBottom: spacing.xxl }}>
          <Text style={[styles.sectionTitle, { color: colors.text, fontSize: fontSizes.subtitle, marginBottom: spacing.sm }]}>
            Hazırlanış Adımları 📝
          </Text>
          <Text style={[styles.instructions, { color: colors.textSecondary, fontSize: fontSizes.bodySmall }]}>
            {instructions}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bannerImage: {
    width: '100%',
    height: 240,
  },
  contentCard: {
    marginTop: -20,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontWeight: '800',
    flex: 1,
    marginRight: 10,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontWeight: '700',
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontWeight: '700',
  },
  ingredientRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
  },
  ingredientText: {
    fontWeight: '500',
    flex: 1,
  },
  statusTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  instructions: {
    lineHeight: 22,
  },
});
