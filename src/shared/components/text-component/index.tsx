import React, {FC} from 'react';
import {StyleProp, Text as RNText, TextStyle} from 'react-native';
import {palette} from '@styles/palette.ts';
import styles from '@shared/components/text-component/styles.ts';
import Element = React.JSX.Element;

interface ITextComponent {
  style?: StyleProp<TextStyle>;
  children: string;
  className?: string | Element | undefined;
  onPress?: () => void;
}


const Text: FC<ITextComponent> = ({style, children, className, onPress}) => {

  return (
    <RNText onPress={onPress} className={`text-[${palette.text}] text-base ${className || ''}`} style={[styles.text, style]}>
      {children}
    </RNText>
  );
};

export default Text;
