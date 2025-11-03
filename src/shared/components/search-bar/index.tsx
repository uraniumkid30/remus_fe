import { searchIcon } from '@assets/svgs/SvgConstants';
import React from 'react';
import {View} from 'react-native';
import { SvgXml } from 'react-native-svg';
import InputField from '../input-field';
import { IInputField } from '../name-input';

const SearchBar = ({value, onChangeText, placeholder}: IInputField) => {
  return (
    <InputField
    keyboardType='default'
    placeholder={placeholder}
    value={value}
    onChangeText={onChangeText}
    isSearch={true}
    />
  );
};

export default SearchBar;
