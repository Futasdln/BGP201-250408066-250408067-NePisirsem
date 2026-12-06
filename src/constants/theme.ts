export interface ThemeColors {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  accentAmber: string;
  secondary: string;
  secondaryLight: string;
  background: string;
  surface: string;
  card: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  error: string;
  success: string;
  warning: string;
  badge: string;
  inputBackground: string;
}

export const LIGHT_COLORS: ThemeColors = {
  primary: '#F4733D', // Logodaki sıcak turuncu ("Ne" ve ana ikon rengi)
  primaryLight: '#FFF0E8',
  primaryDark: '#E8533F', // Logodaki mercan-kırmızı alt geçiş tonu
  accentAmber: '#FEB63E', // Logodaki sıcak kehribar-altın üst geçiş tonu
  secondary: '#335D76', // Logodaki çatal/kaşık ve "Pişirsem" laciverti
  secondaryLight: '#EBF2F6',
  background: '#FAF8F6',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  text: '#1E3342',
  textSecondary: '#4F6778',
  textMuted: '#8FA0AC',
  border: '#E8E4DF',
  error: '#E53E3E',
  success: '#2E9D68',
  warning: '#F59E0B',
  badge: '#FFF3EC',
  inputBackground: '#F7F5F2',
};

export const DARK_COLORS: ThemeColors = {
  primary: '#FF824D',
  primaryLight: '#3B2219',
  primaryDark: '#F05A43',
  accentAmber: '#FFC45C',
  secondary: '#6DA5C7', // Koyu temada okunaklı çatal/kaşık lacivert-mavi tonu
  secondaryLight: '#1E2D38',
  background: '#121619',
  surface: '#1B2126',
  card: '#222930',
  text: '#F7F8FA',
  textSecondary: '#C3CDD6',
  textMuted: '#7D8B97',
  border: '#2F3840',
  error: '#FC8181',
  success: '#68D391',
  warning: '#F6AD55',
  badge: '#33231D',
  inputBackground: '#1D242B',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const FONT_SIZES = {
  caption: 12,
  bodySmall: 14,
  body: 16,
  subtitle: 18,
  title: 22,
  header: 28,
  hero: 34,
};

export const BORDER_RADIUS = {
  sm: 6,
  md: 12,
  lg: 18,
  xl: 24,
  round: 999,
};

export const SHADOWS = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 10,
    elevation: 8,
  },
};

export const THEME = {
  colors: LIGHT_COLORS,
  spacing: SPACING,
  fontSizes: FONT_SIZES,
  borderRadius: BORDER_RADIUS,
  shadows: SHADOWS,
};
