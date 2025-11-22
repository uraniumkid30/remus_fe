import React, {FC} from 'react';
import {Pressable, View} from 'react-native';
import Text from '@shared/components/text-component';

interface IProfileOption {
  leftIcon?: any;
  sideIcon?: any;
  label: string;
  rightIcon?: any;
  onPress?: () => void;
  labelStyes?: string;
}



const ProfileOption: FC<IProfileOption> = ({leftIcon, sideIcon, label, rightIcon, onPress, labelStyes}) => {

  return (
    <Pressable onPress={onPress} className={'py-4 flex-row items-center'}>
      {leftIcon && leftIcon}
      <Text className={`ml-3 ${labelStyes} mr-2`}>{label}</Text>
      {sideIcon && sideIcon}
      <View className={'ml-auto'}>
        {rightIcon && rightIcon}
      </View>
    </Pressable>
  )
};

export default ProfileOption;
