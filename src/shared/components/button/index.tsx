import React from 'react';
import {Pressable, View, ActivityIndicator, ViewStyle, TextStyle} from 'react-native';
import styles from './styles.ts';
import Text from '@shared/components/text-component';
import LinearGradient from 'react-native-linear-gradient';
import {palette} from '@styles/palette.ts';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  icon?: JSX.Element;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  disabled?: boolean;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
  buttonWidth?: string | number;
  contentContainerStyle?: ViewStyle;
  textStyle?: TextStyle;
}

const Button: React.FC<ButtonProps> = React.memo(
  ({
    label,
    onPress,
    variant = '',
    icon,
    iconPosition = 'left',
    loading = false,
    disabled = false,
    backgroundColor,
    borderColor,
    textColor,
    buttonWidth = '100%',
    contentContainerStyle,
    textStyle,
  }) => {
    const isPrimary = variant === 'primary';
    const containerStyles = [
      styles.base,
      isPrimary ? styles.primary : styles.secondary,
    ];

    return (
      <Pressable
        onPress={onPress}
        style={({pressed}) => [
          ...containerStyles,
          !isPrimary && borderColor && {borderColor},
          buttonWidth && {width: buttonWidth},
        ]}
        disabled={disabled || loading}
        accessibilityRole="button">
        {isPrimary ? (
          <LinearGradient
            colors={[
              disabled ? palette.lightAccent : palette.accent,
              disabled ? palette.lightAccent : palette.darkAccent,
            ]}
            start={{x: 0, y: 0.8}}
            end={{x: 1, y: 0.5}}
            style={[styles.contentContainer, contentContainerStyle]}>
            {loading ? (
              <ActivityIndicator color={palette.white} />
            ) : (
              <View style={styles.content}>
                {icon && iconPosition === 'left' && icon}
                <Text
                  style={[styles.text, textStyle, {color: textColor || palette.white}]}>
                  {label}
                </Text>
                {icon && iconPosition === 'right' && icon}
              </View>
            )}
          </LinearGradient>
        ) : loading ? (
          <ActivityIndicator color={palette.darkAccent} />
        ) : (
          <View style={styles.content}>
            {icon && iconPosition === 'left' && icon}
            <Text style={[styles.text, textColor && {color: textColor}]}>
              {label}
            </Text>
            {icon && iconPosition === 'right' && icon}
          </View>
        )}
      </Pressable>
    );
  },
);

export default Button;
