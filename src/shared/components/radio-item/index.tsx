import React, {FC} from 'react';
import {Pressable, View} from 'react-native';
import Text from '@shared/components/text-component';
import styles from './styles';

export interface IRadioItem {
  leftIcon?: any;
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

const RadioItem: FC<IRadioItem> = ({leftIcon, label, selected = false, onPress}) => {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      {leftIcon && <View style={styles.iconContainer}>{leftIcon}</View>}
      <Text style={styles.label}>{label}</Text>
      <View style={styles.radioWrapper}>
        <View style={[styles.radioOuter, selected && styles.radioOuterSelected]}>
          {selected && <View style={styles.radioInner} />}
        </View>
      </View>
    </Pressable>
  );
};

export default RadioItem;
