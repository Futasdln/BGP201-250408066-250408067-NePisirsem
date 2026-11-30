import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

interface CategoryChipProps {
  label: string;
  icon?: string;
  isSelected: boolean;
  onPress: () => void;
}

export const CategoryChip: React.FC<CategoryChipProps> = ({
  label,
  icon,
  isSelected,
  onPress,
}) => {
  const { colors, fontSizes, spacing, borderRadius } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.chip,
        {
          borderRadius: borderRadius.round,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
          backgroundColor: isSelected ? colors.primary : colors.surface,
          borderColor: isSelected ? colors.primary : colors.border,
        },
      ]}
    >
      {icon ? <Text style={styles.icon}>{icon}</Text> : null}
      <Text
        style={[
          styles.label,
          {
            fontSize: fontSizes.bodySmall,
            color: isSelected ? '#FFFFFF' : colors.textSecondary,
            fontWeight: isSelected ? '700' : '500',
          },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    marginRight: 8,
  },
  icon: {
    marginRight: 6,
    fontSize: 14,
  },
  label: {
    letterSpacing: 0.2,
  },
});
