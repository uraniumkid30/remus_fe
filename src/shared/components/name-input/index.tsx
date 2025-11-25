import React from 'react';
import {Image} from 'react-native';
import InputField from '@shared/components/input-field';
import {ProfileIcon} from '@assets/images';
import { SvgXml } from 'react-native-svg';
import { bank, nameIcon } from '@assets/svgs/SvgConstants';

export interface IInputField {
  value: string;
  placeholder: string;
  type?: string;
  maxLength?: number;
  onChangeText: React.Dispatch<React.SetStateAction<string>>;
  isEditable?: boolean;
}

const NameInput = ({ value, placeholder, onChangeText, type, isEditable }: IInputField) => {
  const NameIcon = <SvgXml xml={nameIcon}/>;
  const BankIcon = <SvgXml xml={bank}/>

  return (
    <InputField
      keyboardType="ascii-capable"
      Icon={type === 'name' ? NameIcon : BankIcon}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      isPassword={false}
      isEditable={isEditable}
    />
  );
};

export default NameInput;
