import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { CustomButton } from './CustomButton';

interface EmptyStateProps {
  icon: string;
  title: string;
  description: string;
  actionTitle?: string;
  onActionPress?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionTitle,
  onActionPress,
}) => {
  const { colors, fontSizes, spacing } = useTheme();

  return (
    <View style={[styles.container, { padding: spacing.xl }]}>
      <Text style={styles.icon}>{icon}</Text>
      <Text
        style={[
          styles.title,
          {
            color: colors.text,
            fontSize: fontSizes.subtitle,
            marginTop: spacing.md,
          },
        ]}
      >
        {title}
      </Text>
      <Text
        style={[
          styles.description,
          {
            color: colors.textSecondary,
            fontSize: fontSizes.bodySmall,
            marginTop: spacing.xs,
          },
          actionTitle ? { marginBottom: spacing.lg } : null,
        ]}
      >
        {description}
      </Text>
      {actionTitle && onActionPress ? (
        <CustomButton
          title={actionTitle}
          onPress={onActionPress}
          variant="outline"
          size="small"
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 44,
  },
  title: {
    fontWeight: '700',
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
    lineHeight: 20,
  },
});
