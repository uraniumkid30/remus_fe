import React from 'react';
import {Image} from 'react-native';
import {IInputField} from '@shared/components/name-input';
import InputField from '@shared/components/input-field';
import {PasswordIcon} from '@assets/images';

const PasswordInput = ({value, placeholder, onChangeText, maxLength}: IInputField) => {
  const Icon = <Image source={PasswordIcon} height={24} width={24} />;

  return (
    <InputField
      keyboardType="ascii-capable"
      Icon={Icon}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      maxLength={maxLength}
      // isPassword={true}
    />
  );
};

export default PasswordInput;
