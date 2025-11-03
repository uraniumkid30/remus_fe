import React from 'react';
import {Image, View} from 'react-native';
import Text from '@shared/components/text-component';
import {Scanner} from '@assets/images';

const FaceIdComponent = () => {
  return (
    <View className="w-3/5 mx-auto items-center justify-center">
      <Text className="text-center text-base font-bold  mb-5 text-[#555]">
        Please, Keep phone Stable in front of your face
      </Text>
      <Image source={Scanner} />
    </View>
  );
};

export default FaceIdComponent;
