import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { RecipeCard } from '../components/RecipeCard';
import { SearchBar } from '../components/SearchBar';
import { CategoryChip } from '../components/CategoryChip';
import { EmptyState } from '../components/EmptyState';
import { BrandLogo } from '../components/BrandLogo';
import { Recipe } from '../types';

const MOCK_RECIPES: Recipe[] = [
  {
    id: '52772',
    title: 'Teriyaki Tavuk & Sebze',
    category: 'Tavuk',
    area: 'Japon',
    instructions: 'Tavuk göğsünü doğrayın. Soya sosu ve sarımsak ile marine edin. Sebzeleri soteleyip tavuğu ekleyin.',
    thumbnail: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
    ingredients: [
      { name: 'Tavuk Göğsü', measure: '500g', inPantry: true },
      { name: 'Soya Sosu', measure: '3 yemek kaşığı', inPantry: true },
      { name: 'Sarımsak', measure: '2 diş', inPantry: true },
      { name: 'Biber', measure: '2 adet', inPantry: false },
    ],
    preparationTimeMinutes: 15,
    cookingTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    matchPercentage: 75,
    missingIngredientsCount: 1,
  },
  {
    id: '52804',
    title: 'Kremalı Mantarlı Makarna',
    category: 'Makarna',
    area: 'İtalyan',
    instructions: 'Makarnayı haşlayın. Mantarları tereyağında soteleyip krema ekleyin. Makarnayla harmanlayın.',
    thumbnail: 'https://www.themealdb.com/images/media/meals/ustsqw1468250014.jpg',
    ingredients: [
      { name: 'Makarna', measure: '1 paket', inPantry: true },
      { name: 'Mantar', measure: '300g', inPantry: true },
      { name: 'Krema', measure: '200ml', inPantry: true },
      { name: 'Kaşar Peyniri', measure: '100g', inPantry: true },
    ],
    preparationTimeMinutes: 10,
    cookingTimeMinutes: 15,
    servings: 3,
    difficulty: 'Kolay',
    matchPercentage: 100,
    missingIngredientsCount: 0,
  },
  {
    id: '52977',
    title: 'Geleneksel Mercimek Çorbası',
    category: 'Çorba',
    area: 'Türk',
    instructions: 'Mercimek, soğan, havuç ve patatesi haşlayın. Blenderdan geçirip tereyağlı nane sosu dökün.',
    thumbnail: 'https://www.themealdb.com/images/media/meals/7n8su21699013057.jpg',
    ingredients: [
      { name: 'Kırmızı Mercimek', measure: '1 su bardağı', inPantry: true },
      { name: 'Soğan', measure: '1 adet', inPantry: true },
      { name: 'Havuç', measure: '1 adet', inPantry: false },
      { name: 'Tereyağı', measure: '1 yemek kaşığı', inPantry: true },
    ],
    preparationTimeMinutes: 10,
    cookingTimeMinutes: 25,
    servings: 4,
    difficulty: 'Kolay',
    matchPercentage: 75,
    missingIngredientsCount: 1,
  },
];

const CATEGORIES = ['Tümü', 'Tavuk', 'Makarna', 'Çorba', 'Tatlı', 'Sebze'];

export default function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { colors, spacing, fontSizes, borderRadius } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const filteredRecipes = MOCK_RECIPES.filter((recipe) => {
    const matchesCat = selectedCategory === 'Tümü' || recipe.category === selectedCategory;
    const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={filteredRecipes}
        keyExtractor={(item) => item.id}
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
        contentContainerStyle={{ padding: spacing.md }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />
        }
        ListHeaderComponent={
          <View style={{ marginBottom: spacing.md }}>
            <View
              style={[
                styles.welcomeBanner,
                {
                  backgroundColor: colors.primaryLight,
                  borderColor: colors.primary + '25',
                  borderRadius: borderRadius.lg,
                  padding: spacing.lg,
                },
              ]}
            >
              <View style={styles.welcomeHeaderRow}>
                <BrandLogo size="small" showWordmark={false} />
                <View style={[styles.welcomeTextCol, { marginLeft: spacing.md }]}>
                  <Text style={[styles.welcomeTitle, { color: colors.secondary, fontSize: fontSizes.title }]}>
                    Bugün <Text style={{ color: colors.primary }}>NePişirsem</Text>?
                  </Text>
                  <Text style={[styles.welcomeSub, { color: colors.textSecondary, fontSize: fontSizes.bodySmall, marginTop: spacing.xs }]}>
                    Kilerinizdeki malzemelere göre eşleşen tarifler aşağıda listelendi.
                  </Text>
                </View>
              </View>
            </View>

            <View style={{ marginTop: spacing.md }}>
              <SearchBar
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Tarif veya yemek adı ara..."
              />
            </View>

            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={CATEGORIES}
              keyExtractor={(item) => item}
              style={{ marginTop: spacing.md }}
              renderItem={({ item }) => (
                <CategoryChip
                  label={item}
                  isSelected={selectedCategory === item}
                  onPress={() => setSelectedCategory(item)}
                />
              )}
            />
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon="🥣"
            title="Tarif Bulunamadı"
            description="Arama kriterlerinize uygun tarif bulunamadı. Lütfen başka bir filtre veya arama terimi deneyin."
            actionTitle="Filtreleri Temizle"
            onActionPress={() => {
              setSearchQuery('');
              setSelectedCategory('Tümü');
            }}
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
  welcomeBanner: {
    borderWidth: 1,
  },
  welcomeHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  welcomeTextCol: {
    flex: 1,
  },
  welcomeTitle: {
    fontWeight: '800',
  },
  welcomeSub: {
    lineHeight: 20,
  },
});
