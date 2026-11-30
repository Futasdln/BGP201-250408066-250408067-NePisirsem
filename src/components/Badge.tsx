import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export type BadgeVariant = 'success' | 'warning' | 'primary' | 'muted';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  icon?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'primary',
  icon,
}) => {
  const { colors, fontSizes, spacing, borderRadius } = useTheme();

  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return {
          bg: colors.success + '20',
          text: colors.success,
          border: colors.success + '40',
        };
      case 'warning':
        return {
          bg: colors.warning + '20',
          text: colors.warning,
          border: colors.warning + '40',
        };
      case 'muted':
        return {
          bg: colors.border,
          text: colors.textSecondary,
          border: colors.border,
        };
      case 'primary':
      default:
        return {
          bg: colors.primaryLight,
          text: colors.primary,
          border: colors.primary + '30',
        };
    }
  };

  const currentVariant = getVariantStyles();

  return (
    <View
      style={[
        styles.badge,
        {
          borderRadius: borderRadius.sm,
          paddingHorizontal: spacing.sm,
          paddingVertical: spacing.xs,
          backgroundColor: currentVariant.bg,
          borderColor: currentVariant.border,
        },
      ]}
    >
      {icon ? <Text style={styles.icon}>{icon}</Text> : null}
      <Text
        style={[
          styles.text,
          {
            color: currentVariant.text,
            fontSize: fontSizes.caption,
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  icon: {
    fontSize: 11,
    marginRight: 4,
  },
  text: {
    fontWeight: '700',
  },
});
