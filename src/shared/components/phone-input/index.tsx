import React from 'react';
import { Image } from 'react-native';
import { IInputField } from '@shared/components/name-input';
import InputField from '@shared/components/input-field';
import { BVNIcon } from '@assets/images';
import { SvgXml } from 'react-native-svg';
import {
  accountNumber,
  bvnIcon,
  phoneNumberIcon,
} from '@assets/svgs/SvgConstants';

interface IPhoneField extends IInputField {
  isBVN?: boolean;
}

const PhoneInput = ({
  value,
  placeholder,
  onChangeText,
  isBVN = false,
  isEditable,
  type,
}: IPhoneField) => {

  const IconToUse = isBVN
    ? <SvgXml xml={bvnIcon} />
    : type === 'phone'
    ? <SvgXml xml={phoneNumberIcon} />
    : <SvgXml xml={accountNumber} />;

  return (
    <InputField
      keyboardType="numeric"
      Icon={IconToUse}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      isPassword={false}
      isEditable={isEditable}
    />
  );
};

export default PhoneInput;
