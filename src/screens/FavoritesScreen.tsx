import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { usePantry } from '../context/PantryContext';
import { RecipeCard } from '../components/RecipeCard';
import { EmptyState } from '../components/EmptyState';

export default function FavoritesScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { colors, spacing, fontSizes, borderRadius } = useTheme();
  const { getSortedRecipes, favoriteRecipeIds } = usePantry();

  const favoriteRecipes = getSortedRecipes().filter((recipe) =>
    favoriteRecipeIds.includes(recipe.id)
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={favoriteRecipes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.md }}
        ListHeaderComponent={
          <View
            style={[
              styles.headerBanner,
              {
                backgroundColor: colors.secondaryLight,
                borderRadius: borderRadius.lg,
                padding: spacing.md,
                marginBottom: spacing.md,
              },
            ]}
          >
            <Text style={[styles.headerTitle, { color: colors.secondary, fontSize: fontSizes.subtitle }]}>
              Favori Tariflerim ★ ({favoriteRecipes.length})
            </Text>
            <Text style={[styles.headerSub, { color: colors.textSecondary, fontSize: fontSizes.caption, marginTop: spacing.xs }]}>
              Beğendiğiniz ve tekrar pişirmek istediğiniz tarifler burada toplanır.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            onPress={() =>
              navigation.navigate('RecipeDetail', {
                recipeId: item.id,
                recipeTitle: item.title,
                recipeThumbnail: item.thumbnail,
              })
            }
          />
        )}
        ListEmptyComponent={
          <EmptyState
            icon="⭐"
            title="Henüz Favori Tarifiniz Yok"
            description="Tarif detay sayfasından yıldız butonuna dokunarak tarifleri favorilerinize ekleyebilirsiniz."
            actionTitle="Tariflere Göz At"
            onActionPress={() => navigation.navigate('MainTabs', { screen: 'HomeTab' })}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerBanner: {},
  headerTitle: {
    fontWeight: '800',
  },
  headerSub: {
    lineHeight: 18,
  },
});
