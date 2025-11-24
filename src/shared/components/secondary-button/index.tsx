import Text from '@shared/components/text-component';
import React from 'react';
import { Pressable, TextStyle } from 'react-native';
import { SvgXml } from 'react-native-svg';
import styles from './styles';

export interface IButton {
  text: string;
  handlePress: () => void;
  shouldHaveFlex?: boolean;
  hasIcon?: boolean;
  icon?: string | null;
  className?: string;
  textStyles?: TextStyle,
  width?: 'full' | 'flex' | 'fit' | 'auto';
}

const SecondaryButton = (
  {text, icon, handlePress, shouldHaveFlex = true, hasIcon = false, className, width = 'full', textStyles }: IButton,
  ) => {
  // Determine width class based on width prop or shouldHaveFlex (backward compatibility)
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
    // Fallback to shouldHaveFlex for backward compatibility
    return shouldHaveFlex ? 'flex-1' : '';
  };

  // Show icon if either hasIcon is true OR icon prop is provided
  const shouldShowIcon = hasIcon || !!icon;

  return (
    <Pressable
      onPress={handlePress}
      className={`${getWidthClass()} flex-row h-14 bg-white border-2 border-blue-200 justify-center items-center rounded-full ${className}`}
      style={styles.shadow}>
      {shouldShowIcon && icon && <SvgXml xml={icon} className="mr-2" />}
      <Text style={[styles.buttonText, textStyles]}>{text}</Text>
    </Pressable>
  );
};

export default SecondaryButton;
