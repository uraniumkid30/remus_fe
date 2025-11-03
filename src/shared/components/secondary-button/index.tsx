import React from 'react';
import styles from './styles';
import {ImageProps, Pressable} from 'react-native';
import Text from '@shared/components/text-component';
import {SvgXml} from 'react-native-svg';

export interface IButton {
  text: string;
  handlePress: () => void;
  shouldHaveFlex?: boolean;
  hasIcon?: boolean;
  icon?: string | null;
  className?: string
}

const SecondaryButton = (
  {text, icon, handlePress, shouldHaveFlex = true, hasIcon = false, className }: IButton,
  ) => {
  return (
    <Pressable
      onPress={handlePress}
      className={`${
        shouldHaveFlex ? 'flex-1' : ''
      } flex-row h-14 bg-white border-2 border-blue-200 justify-center items-center rounded-full ${className}`}
      style={styles.shadow}>
      {hasIcon && <SvgXml xml={icon ?? null} />}
      <Text style={styles.buttonText}>{text}</Text>
    </Pressable>
  );
};

export default SecondaryButton;
