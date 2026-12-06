import React from 'react';
import { View, Text, Image, StyleSheet, ImageStyle, StyleProp, ViewStyle } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const BRAND_LOGO = require('../../assets/logo.png');

export interface BrandLogoProps {
  size?: 'small' | 'medium' | 'large';
  showWordmark?: boolean;
  layout?: 'vertical' | 'horizontal';
  style?: StyleProp<ViewStyle>;
}

const SIZE_MAP = {
  small: { icon: 36, radius: 10, font: 18 },
  medium: { icon: 64, radius: 16, font: 26 },
  large: { icon: 96, radius: 24, font: 32 },
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'large',
  showWordmark = true,
  layout = 'vertical',
  style,
}) => {
  const { colors, spacing, shadows } = useTheme();
  const dimensions = SIZE_MAP[size];

  const imageStyle: StyleProp<ImageStyle> = {
    width: dimensions.icon,
    height: dimensions.icon,
    borderRadius: dimensions.radius,
  };

  return (
    <View
      style={[
        styles.container,
        layout === 'horizontal' ? styles.horizontal : styles.vertical,
        style,
      ]}
    >
      <View
        style={[
          styles.iconShadowWrapper,
          shadows.md,
          { borderRadius: dimensions.radius },
        ]}
      >
        <Image source={BRAND_LOGO} style={imageStyle} resizeMode="contain" />
      </View>

      {showWordmark ? (
        <View
          style={[
            styles.wordmarkRow,
            layout === 'horizontal'
              ? { marginLeft: spacing.sm }
              : { marginTop: spacing.md },
          ]}
        >
          <Text
            style={[
              styles.wordmarkText,
              { color: colors.primary, fontSize: dimensions.font },
            ]}
          >
            Ne
          </Text>
          <Text
            style={[
              styles.wordmarkText,
              { color: colors.secondary, fontSize: dimensions.font },
            ]}
          >
            Pişirsem
          </Text>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  vertical: {
    flexDirection: 'column',
  },
  horizontal: {
    flexDirection: 'row',
  },
  iconShadowWrapper: {
    backgroundColor: 'transparent',
  },
  wordmarkRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  wordmarkText: {
    fontWeight: '800',
    letterSpacing: -0.5,
  },
});
