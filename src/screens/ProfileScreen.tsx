import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { usePantry } from '../context/PantryContext';
import { CustomButton } from '../components/CustomButton';
import { BrandLogo } from '../components/BrandLogo';

export default function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { isDarkMode, toggleTheme, colors, spacing, fontSizes, borderRadius, shadows } = useTheme();
  const { pantryItems, favoriteRecipeIds, recipes } = usePantry();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ padding: spacing.md }}
    >
      <View
        style={[
          styles.profileCard,
          shadows.sm,
          { backgroundColor: colors.card, borderColor: colors.border, borderRadius: borderRadius.lg, padding: spacing.lg },
        ]}
      >
        <BrandLogo size="medium" showWordmark layout="vertical" />
        <Text style={[styles.userEmail, { color: colors.textSecondary, fontSize: fontSizes.bodySmall, marginTop: spacing.xs }]}>
          Akıllı Mutfak & Tarif Asistanı
        </Text>

        <View style={[styles.statsRow, { borderColor: colors.border, marginTop: spacing.md, paddingTop: spacing.md }]}>
          <View style={styles.statBox}>
            <Text style={[styles.statNum, { color: colors.primary, fontSize: fontSizes.title }]}>
              {pantryItems.length}
            </Text>
            <Text style={{ color: colors.textMuted, fontSize: fontSizes.caption }}>Kiler Malzemesi</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statNum, { color: colors.secondary, fontSize: fontSizes.title }]}>
              {favoriteRecipeIds.length}
            </Text>
            <Text style={{ color: colors.textMuted, fontSize: fontSizes.caption }}>Favori Tarif</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statNum, { color: colors.accentAmber, fontSize: fontSizes.title }]}>
              {recipes.length}
            </Text>
            <Text style={{ color: colors.textMuted, fontSize: fontSizes.caption }}>Toplam Tarif</Text>
          </View>
        </View>
      </View>

      <View style={[styles.actionsCard, { marginTop: spacing.md }]}>
        <CustomButton
          title="★ Favori Tariflerimi Gör"
          onPress={() => navigation.navigate('Favorites')}
          variant="secondary"
        />
        <CustomButton
          title="+ Kendi Tarifimi Ekle"
          onPress={() => navigation.navigate('AddRecipe')}
          variant="outline"
          style={{ marginTop: spacing.sm }}
        />
      </View>

      <View style={[styles.settingsCard, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: borderRadius.lg, padding: spacing.md, marginTop: spacing.md }]}>
        <Text style={[styles.settingsTitle, { color: colors.text, fontSize: fontSizes.body, marginBottom: spacing.sm }]}>
          Uygulama Tercihleri
        </Text>

        <View style={styles.settingRow}>
          <View style={styles.settingTextCol}>
            <Text style={[styles.settingLabel, { color: colors.text, fontSize: fontSizes.bodySmall }]}>
              Karanlık Mod (Dark Mode) 🌙
            </Text>
            <Text style={{ color: colors.textMuted, fontSize: fontSizes.caption }}>
              Grup projesi yönergesi ek özelliği
            </Text>
          </View>
          <Switch
            value={isDarkMode}
            onValueChange={toggleTheme}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={'#FFFFFF'}
          />
        </View>
      </View>

      <View style={[styles.infoCard, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: borderRadius.lg, padding: spacing.md, marginTop: spacing.md, marginBottom: spacing.xl }]}>
        <Text style={[styles.infoTitle, { color: colors.text, fontSize: fontSizes.bodySmall }]}>
          📌 Proje Bilgileri (BGP 201)
        </Text>
        <Text style={[styles.infoText, { color: colors.textSecondary, fontSize: fontSizes.caption, marginTop: spacing.xs }]}>
          • Geliştiriciler: Arda Elibüyük (250408067) & Furkan Taşdelen (250408066){"\n"}
          • Teknoloji: React Native + TypeScript + TheMealDB & Firebase{"\n"}
          • Ekran Sayısı: 8 Ekran (Tarif odaklı kesintisiz kullanım){"\n"}
          • Ek Özellik: Karanlık Tema (Dark Mode) Entegrasyonu
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileCard: {
    alignItems: 'center',
    borderWidth: 1,
  },
  userEmail: {
    fontWeight: '500',
  },
  statsRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    borderTopWidth: 1,
  },
  statBox: {
    alignItems: 'center',
  },
  statNum: {
    fontWeight: '800',
  },
  actionsCard: {},
  settingsCard: {
    borderWidth: 1,
  },
  settingsTitle: {
    fontWeight: '700',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  settingTextCol: {
    flex: 1,
  },
  settingLabel: {
    fontWeight: '600',
  },
  infoCard: {
    borderWidth: 1,
  },
  infoTitle: {
    fontWeight: '700',
  },
  infoText: {
    lineHeight: 18,
  },
});
