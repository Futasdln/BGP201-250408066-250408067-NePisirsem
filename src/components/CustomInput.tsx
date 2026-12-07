import React, { ComponentRef, forwardRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  TextInputProps,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';

export type CustomInputRef = ComponentRef<typeof TextInput>;

export interface CustomInputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export const CustomInput = forwardRef<CustomInputRef, CustomInputProps>(
  ({ label, error, style, secureTextEntry, ...textInputProps }, ref) => {
    const { colors, spacing, fontSizes, borderRadius } = useTheme();
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const isSecure = Boolean(secureTextEntry) && !isPasswordVisible;

    return (
      <View style={[styles.container, { marginBottom: spacing.md }]}>
        {label ? (
          <Text
            style={[
              styles.label,
              {
                color: colors.textSecondary,
                fontSize: fontSizes.bodySmall,
                marginBottom: spacing.xs,
              },
            ]}
          >
            {label}
          </Text>
        ) : null}

        <View
          style={[
            styles.inputWrapper,
            {
              backgroundColor: colors.inputBackground,
              borderColor: error ? colors.error : colors.border,
              borderRadius: borderRadius.md,
              paddingHorizontal: spacing.md,
            },
          ]}
        >
          <TextInput
            ref={ref}
            placeholderTextColor={colors.textMuted}
            secureTextEntry={isSecure}
            style={[
              styles.input,
              {
                color: colors.text,
                paddingVertical: spacing.sm + 4,
                fontSize: fontSizes.body,
              },
              style,
            ]}
            {...textInputProps}
          />
          {secureTextEntry ? (
            <TouchableOpacity
              onPress={() => setIsPasswordVisible((prev) => !prev)}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              style={styles.toggleButton}
            >
              <Text
                style={[
                  styles.toggleText,
                  { color: colors.secondary, fontSize: fontSizes.caption },
                ]}
              >
                {isPasswordVisible ? 'Gizle' : 'Göster'}
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>

        {error ? (
          <Text
            style={[
              styles.errorText,
              {
                color: colors.error,
                fontSize: fontSizes.caption,
                marginTop: spacing.xs,
              },
            ]}
          >
            {error}
          </Text>
        ) : null}
      </View>
    );
  }
);

CustomInput.displayName = 'CustomInput';

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    fontWeight: '600',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  input: {
    flex: 1,
  },
  toggleButton: {
    marginLeft: 8,
  },
  toggleText: {
    fontWeight: '700',
  },
  errorText: {
    fontWeight: '500',
  },
});
