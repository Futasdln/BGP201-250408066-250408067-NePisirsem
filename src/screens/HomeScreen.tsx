import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { usePantry } from '../context/PantryContext';
import { RecipeCard } from '../components/RecipeCard';
import { SearchBar } from '../components/SearchBar';
import { CategoryChip } from '../components/CategoryChip';
import { EmptyState } from '../components/EmptyState';
import { BrandLogo } from '../components/BrandLogo';
import { CustomButton } from '../components/CustomButton';

const CATEGORIES = ['Tümü', 'Kahvaltı', 'Çorba', 'Tavuk', 'Makarna', 'Sebze', 'Tatlı'];

export default function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { colors, spacing, fontSizes, borderRadius } = useTheme();
  const { getSortedRecipes } = usePantry();
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 800);
  };

  const filteredRecipes = getSortedRecipes().filter((recipe) => {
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

              <View style={[styles.quickActionsRow, { marginTop: spacing.md }]}>
                <CustomButton
                  title="+ Tarif Ekle"
                  onPress={() => navigation.navigate('AddRecipe')}
                  variant="primary"
                  size="small"
                  style={styles.quickActionBtn}
                />
                <CustomButton
                  title="★ Favorilerim"
                  onPress={() => navigation.navigate('Favorites')}
                  variant="secondary"
                  size="small"
                  style={styles.quickActionBtn}
                />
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
  quickActionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  quickActionBtn: {
    flex: 1,
  },
});
