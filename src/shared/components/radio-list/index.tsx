import React, {FC, useState} from 'react';
import {View} from 'react-native';
import RadioItem from '@shared/components/radio-item';
import styles from './styles';

export interface IRadioOption {
  label: string;
  value: string;
  leftIcon?: any;
}

export interface IRadioList {
  options: IRadioOption[];
  defaultValue?: string;
  onSelectionChange?: (value: string) => void;
}

const RadioList: FC<IRadioList> = ({options, defaultValue, onSelectionChange}) => {
  const [selectedValue, setSelectedValue] = useState<string | undefined>(defaultValue);

  const handleSelection = (value: string) => {
    setSelectedValue(value);
    if (onSelectionChange) {
      onSelectionChange(value);
    }
  };

  return (
    <View style={styles.container}>
      {options.map((option) => (
        <RadioItem
          key={option.value}
          label={option.label}
          leftIcon={option.leftIcon}
          selected={selectedValue === option.value}
          onPress={() => handleSelection(option.value)}
        />
      ))}
    </View>
  );
};

export default RadioList;
