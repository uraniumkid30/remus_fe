import React, {FC} from 'react';
import {Pressable, View} from 'react-native';
import Text from '@shared/components/text-component';

interface IProfileOption {
  leftIcon?: any;
  label: string;
  rightIcon?: any;
  onPress?: () => void;
  labelStyes?: string;
}



const ProfileOption: FC<IProfileOption> = ({leftIcon, label, rightIcon, onPress, labelStyes}) => {

  return (
    <Pressable onPress={onPress} className={'py-4 flex-row items-center'}>
      {leftIcon && leftIcon}
      <Text className={`ml-3 ${labelStyes}`}>{label}</Text>
      <View className={'ml-auto'}>
        {rightIcon && rightIcon}
      </View>
    </Pressable>
  )
};

export default ProfileOption;
