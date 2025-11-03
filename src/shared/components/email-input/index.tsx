import React from 'react';
import InputField from '@shared/components/input-field';
import {IInputField} from '@shared/components/name-input';
import { emailIcon } from '@assets/svgs/SvgConstants';
import { SvgXml } from 'react-native-svg';

const EmailInput = ({value, placeholder, onChangeText}: IInputField) => {
  const Icon = (
    // <Image
    //   source={EmailIcon}
    //   height={24}
    //   width={24}
    // />
    <SvgXml xml={emailIcon} />
  );

  return (
    <InputField
      keyboardType="email-address"
      Icon={Icon}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      isPassword={false}
    />
  );
};

export default EmailInput;
