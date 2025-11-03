import React, {FC} from 'react';
import styles from './styles';
import {Pressable, View} from 'react-native';
import Text from '@shared/components/text-component';
import {useNavigation} from '@react-navigation/native';
import {IBeneficiaryDetails} from '@shared/constants/trannsactionDetails.ts';

export interface IBeneficiaryCard {
  item: IBeneficiaryDetails
}

const SingleBenficiaryCard: FC<IBeneficiaryCard>= ({item}) => {

  const navigation = useNavigation();

  const handlePress = () => {
    navigation.navigate('UploadQrCode', {isPayment: true, details: item});
  }

  return (
    <Pressable onPress={handlePress} style={styles.shadowStyle} className="bg-white mb-2 w-full rounded-full flex-row justify-between items-center py-3 px-4">
      <View className="flex-row items-center">
        <View className="w-11 h-11 p-2.5 mr-2 rounded-2xl justify-center bg-veryLightBlueBg items-center ">
          <Text>{item?.name?.charAt(0)}</Text>
        </View>
        <View className="justify-start">
          <Text className="font-[Lato-700] text-base mb-2">{item?.name}</Text>
        </View>
      </View>
      <View className="justify-end">
        <Text className="font-[Lato-400] mb-2 text-sm">{item?.bankName}</Text>
      </View>
    </Pressable>
  )
};

export default SingleBenficiaryCard;
