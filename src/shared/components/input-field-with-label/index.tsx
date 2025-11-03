import {searchIcon} from '@assets/svgs/SvgConstants';
import React, {useState} from 'react';
import {ReactElement} from 'react';
import {
  KeyboardTypeOptions,
  Pressable,
  StyleProp,
  Text,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import {SvgXml} from 'react-native-svg';
import styles from './styles';

interface LabelInput {
  Icon?: ReactElement;
  keyboardType: KeyboardTypeOptions;
  value: string;
  placeholder: string;
  onChangeText: React.Dispatch<React.SetStateAction<string>>;
  isPassword?: boolean;
  isSearch?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  label: string;
  currency?: string;
}

const InputFieldWithLabel = ({
  isPassword,
  isSearch,
  onChangeText,
  placeholder,
  keyboardType,
  value,
  Icon,
  containerStyle,
  label,
  currency,
}: LabelInput) => {
  return (
    <View style = {styles.container}>
      <Text style = {styles.label}>{label}</Text>
      <View style={[styles.subContainer, containerStyle]}>
        <View style={styles.currency}>
          <Text style={styles.currencySymbol}>{currency}</Text>
        </View>
        <TextInput
          placeholder={placeholder}
          // className="h-full w-full"
          placeholderTextColor={isSearch ? '#555555' : '#000915'}
          style= {styles.textInput}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
        />
      </View>
    </View>
  );
};

export default InputFieldWithLabel;
