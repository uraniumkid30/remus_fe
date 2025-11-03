import React from 'react';
import {Image, View} from 'react-native';
import Text from '@shared/components/text-component';
import {Fingerprint} from '@assets/images';

const FingerprintComponent = () => {
  return (
    <View className="w-3/5 mx-auto items-center justify-center">
      <Text className="text-center text-base font-bold  mb-5 text-[#555]">
        Please, Keep Finger Stable on your Phone sensor
      </Text>
      <Image source={Fingerprint} style={{width: 90, height: 100}} />
    </View>
  );
};

export default FingerprintComponent;
