import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { usePantry } from '../context/PantryContext';
import { RecipeCard } from '../components/RecipeCard';
import { CategoryChip } from '../components/CategoryChip';
import { EmptyState } from '../components/EmptyState';

const DIFFICULTY_FILTERS = ['Tümü', 'Kolay', 'Orta', 'Zor'];
const MATCH_FILTERS = [
  { id: 'matched', label: 'Kilerimle Eşleşenler' },
  { id: 'ready', label: '%50+ Hazır' },
  { id: 'all', label: 'Tüm Tarifler' },
];

export default function RecipeSearchScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { colors, spacing, fontSizes, borderRadius } = useTheme();
  const { pantryItems, getSortedRecipes } = usePantry();
  const [selectedDifficulty, setSelectedDifficulty] = useState('Tümü');
  const [matchFilter, setMatchFilter] = useState('matched');

  const computedRecipes = getSortedRecipes();

  const filteredList = computedRecipes.filter((recipe) => {
    const matchesDiff =
      selectedDifficulty === 'Tümü' || recipe.difficulty === selectedDifficulty;
    const pct = recipe.matchPercentage ?? 0;
    const matchesPantry =
      matchFilter === 'all'
        ? true
        : matchFilter === 'ready'
        ? pct >= 50
        : pct > 0;
    return matchesDiff && matchesPantry;
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={filteredList}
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
        ListHeaderComponent={
          <View style={{ marginBottom: spacing.md }}>
            <View
              style={[
                styles.matchHeader,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  borderRadius: borderRadius.lg,
                  padding: spacing.md,
                },
              ]}
            >
              <Text style={[styles.headerTitle, { color: colors.text, fontSize: fontSizes.subtitle }]}>
                Kiler Eşleşme Oranları 📊
              </Text>
              <Text style={[styles.headerSub, { color: colors.textSecondary, fontSize: fontSizes.bodySmall }]}>
                Kilerinizdeki {pantryItems.length} malzemeye göre {filteredList.length} tarif listelendi.
              </Text>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{ marginTop: spacing.md }}
              >
                {MATCH_FILTERS.map((mf) => (
                  <CategoryChip
                    key={mf.id}
                    label={mf.label}
                    isSelected={matchFilter === mf.id}
                    onPress={() => setMatchFilter(mf.id)}
                  />
                ))}
              </ScrollView>

              <View style={[styles.filterRow, { marginTop: spacing.sm }]}>
                {DIFFICULTY_FILTERS.map((diff) => (
                  <CategoryChip
                    key={diff}
                    label={diff}
                    isSelected={selectedDifficulty === diff}
                    onPress={() => setSelectedDifficulty(diff)}
                  />
                ))}
              </View>
            </View>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon="🔍"
            title="Eşleşen Tarif Yok"
            description="Kilerinizdeki malzemeler veya seçtiğiniz filtreye uygun tarif bulunamadı. Kilerim sekmesinden yeni malzeme ekleyebilirsiniz."
            actionTitle="Tüm Tarifleri Göster"
            onActionPress={() => {
              setSelectedDifficulty('Tümü');
              setMatchFilter('all');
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
  matchHeader: {
    borderWidth: 1,
  },
  headerTitle: {
    fontWeight: '800',
  },
  headerSub: {
    marginTop: 4,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});
