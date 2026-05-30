import React from 'react';
import styles from './styles';
import {Pressable, View} from 'react-native';
import {CreditTransactionIconSvg, DebitTransactionIconSvg} from '@features/home/HomeSvgs.tsx';
import Text from '@shared/components/text-component';
import {ITransactionDetails} from '../../../../shared/constants/trannsactionDetails';
import {useNavigation} from '@react-navigation/native';


export interface ITransactionCard {
  item: ITransactionDetails,
  source?: 'home' | 'pay'
}

const TransactionHistoryCard = ({ item, source }: ITransactionCard) => {

  const navigation = useNavigation();

  const handlePress = () => {
    if (source === 'pay'){
      navigation.navigate('UploadQrCode', {isPayment: true, details: item});
    } else {
      navigation.navigate('Receipt', {
        title: 'Receipt',
        name: item?.name,
        date: item?.date,
        time: '',
        amount: item?.amount,
        transactionId: item?.transactionId,
        status: item?.status,
        charges: item?.charges,
        description: item?.description,
        total: item?.total,
        type: item?.type,
      });
    }
  }

  return (
    <Pressable onPress={handlePress} className="bg-white mb-2 w-full  flex-row justify-between items-center py-3 px-4">
      <View className="flex-row items-center">
        {item?.type === 'Debit' ? (<View className="w-11 h-11 p-2.5 mr-2 justify-center bg-[#ff7ccb33] items-center " style={{borderRadius: '100%'}}>
          <DebitTransactionIconSvg />
        </View>) : (
          <View className="w-11 h-11 p-2.5 mr-2 justify-center bg-[#32f9001a] items-center " style={{borderRadius: '100%'}}>
            <CreditTransactionIconSvg />
          </View>
        )}
        <View className="justify-start">
          <Text className="font-[Lato-700] text-base mb-2">{item?.name}</Text>
          <Text className="font-[Lato]  text-[#555] text-xs">{item?.date}</Text>
        </View>
      </View>
      <View className="justify-end">
        <Text className="font-[Lato-700] mb-2 text-base">{item?.amount}</Text>
        {item?.type === 'Debit' ? (<Text className="font-[Lato] self-end text-[#FF005C] text-xs">Sent</Text>)
          : (<Text className="font-[Lato] self-end text-[#32F900] text-xs">Received</Text>)}
      </View>
    </Pressable>
  );
};

export default TransactionHistoryCard;
