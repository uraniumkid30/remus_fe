import React, {ReactElement, useState} from 'react';
import styles from './styles';
import {Pressable, ScrollView, StyleProp, Text, View, ViewStyle} from 'react-native';
import {SvgXml} from 'react-native-svg';
import {dropdown} from '@assets/svgs/SvgConstants';

export interface DropdownProps {
  options: {label: string; value: string}[];
  selectedOption: {label: string; value: string};
  onOptionSelect: (option: {label: string; value: string}) => void;
  dropdownStyles?: StyleProp<ViewStyle>;
  containerStyles?: StyleProp<ViewStyle>;
  selectedItemStyles?: StyleProp<ViewStyle>;
  icons?: ReactElement;
}

const Dropdown: React.FC<DropdownProps> = ({
  options,
  selectedOption,
  onOptionSelect,
  dropdownStyles,
  containerStyles,
  selectedItemStyles,
  icons,
}) => {
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const handleClick = (option: {label: string; value: string}) => {
    onOptionSelect(option);
    setShowDropdown(false);
  };
  return (
    <View style={[styles.container, containerStyles]}>
      <Pressable
        onPress={() => setShowDropdown(currentState => !currentState)}
        style={[styles.pressable, selectedItemStyles]}>
        <View style ={styles.iconContainer}>
          <View>{icons}</View>
          <Text style ={styles.label}>{selectedOption.label}</Text>
        </View>
        <SvgXml xml={dropdown} />
      </Pressable>
      {showDropdown && (
        <View style={[styles.dropDownContainer, dropdownStyles]}>
          <ScrollView
            nestedScrollEnabled
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            {options
              .filter(option => option.value !== selectedOption.value)
              .map(option => (
                <Pressable
                  key={option.value}
                  onPress={() => handleClick(option)}
                  style={styles.dropDownItem}>
                  <Text style={styles.dropDownText}>{option.label}</Text>
                </Pressable>
              ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
};

export default Dropdown;
