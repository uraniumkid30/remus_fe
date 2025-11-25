import React from 'react';
import {Image} from 'react-native';
import {IInputField} from '@shared/components/name-input';
import InputField from '@shared/components/input-field';
import {BVNIcon} from '@assets/images';
import { SvgXml } from 'react-native-svg';
import { accountNumber, phoneNumberIcon } from '@assets/svgs/SvgConstants';

interface IPhoneField extends IInputField {
  isBVN?: boolean;
}

const PhoneInput = ({value, placeholder, onChangeText, isBVN = false, isEditable, type}: IPhoneField) => {
  const PhoneNumberIcon = isBVN ? <Image source={ BVNIcon} height={24} width={24} /> : <SvgXml xml={phoneNumberIcon} />;
  const AccountNumberIcon = <SvgXml xml={accountNumber}/>
  return (
    <InputField
      keyboardType="numeric"
      Icon={type === 'phone' ? PhoneNumberIcon : AccountNumberIcon}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      isPassword={false}
      isEditable={isEditable}
    />
  );
};

export default PhoneInput;
