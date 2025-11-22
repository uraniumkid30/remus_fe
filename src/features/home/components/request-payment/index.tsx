import React from 'react';
import styles from './styles';
import {TouchableOpacity, View} from 'react-native';
import {RequestPaymentSvg} from '@features/home/HomeSvgs.tsx';
import Text from '@shared/components/text-component';
import { useNavigation } from '@react-navigation/native';


const RequestPayment = () => {
const navigation = useNavigation()
  const handleWithdrawNav = () => {
    navigation.navigate('RequestPaymentScreen')
  }

  return (
    <TouchableOpacity className="py-1.5 px-2.5  rounded-full justify-center items-center" onPress={handleWithdrawNav}>
      <View className="items-center">
        <View style={styles.withdrawShadow} className="w-11 h-11 p-2.5 mr-2 rounded-full justify-center items-center">
          <RequestPaymentSvg />
        </View>
        <Text className="text-base font-[Lato] text-[#000915]">Request Payment</Text>
      </View>
    </TouchableOpacity>
  );
};

export default RequestPayment;
