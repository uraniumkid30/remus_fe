import { IButton } from '@shared/components/secondary-button';
import Text from '@shared/components/text-component';
import { palette } from '@styles/palette.ts';
import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  TextStyle,
  View,
} from 'react-native';
import styles from './styles';

interface IPrimaryButton extends IButton {
  gradient: boolean;
  loading?: boolean;
  isFull?: boolean;
  textStyle?: StyleProp<TextStyle>;
  icon?: any;
  iconPosition?: 'left' | 'right';
}

const PrimaryButton = ({ text, gradient, handlePress, isFull = true, loading = false, icon, iconPosition = 'left', textStyle, width }: IPrimaryButton) => {
  // Determine width class based on width prop or isFull (backward compatibility)
  const getWidthClass = () => {
    if (width) {
      switch (width) {
        case 'full':
          return 'w-full';
        case 'flex':
          return 'flex-1';
        case 'fit':
          return 'self-start px-6'; // fit-content equivalent in RN
        case 'auto':
          return '';
        default:
          return '';
      }
    }
    // Fallback to isFull for backward compatibility
    return isFull ? 'w-full' : '';
  };

  const widthClass = getWidthClass();

  if (gradient) {
    return (
      <Pressable onPress={handlePress}>
        <View
          className={`flex ${widthClass} h-14 bg-white justify-center items-center rounded-full ${!isFull && !width ? 'self-start' : ''}`}
          style={styles.shadow}>
          {loading ? (
            <ActivityIndicator color={palette.white} />
          ) : (
            <View style={styles.content}>
              {icon && iconPosition === 'left' && icon}
              <Text
                style={[styles.buttonText, textStyle]}>
                {text}
              </Text>
              {icon && iconPosition === 'right' && icon}
            </View>
          )}
        </View>
      </Pressable>
    );
  } else {
    return (
      <Pressable onPress={handlePress} className={`flex ${widthClass} shrink h-14 bg-white justify-center items-center rounded-full`} style={styles.shadow}>
        {loading ? (
          <ActivityIndicator color={palette.white} />
        ) : (
          <View style={styles.content}>
            {icon && iconPosition === 'left' && icon}
            <Text
              style={[styles.buttonText, textStyle]}>
              {text}
            </Text>
            {icon && iconPosition === 'right' && icon}
          </View>
        )}
      </Pressable>
    );
  }
};

export default PrimaryButton;
