import React from 'react';
import styles from './styles';
import {Pressable, View} from 'react-native';
import {
  CreditTransactionIconSvg,
  DebitTransactionIconSvg,
} from '@features/home/HomeSvgs.tsx';
import Text from '@shared/components/text-component';
import {ITransactionDetails} from '@shared/constants/trannsactionDetails.ts';
import {useNavigation} from '@react-navigation/native';

const SingleNotificationComponent = ({item}: {item: ITransactionDetails}) => {
  const navigation = useNavigation();
  const handlePress = () => {
    navigation.navigate('Receipt', {
      title: 'Transaction details',
      name: item.name,
      date: item.date,
      time: item.date,
      amount: item.amount,
      transactionId: 'Rem308427',
      status: item?.status ?? 'Paid',
      charges: item?.charges ?? '40',
      description: item?.description ?? 'Description',
      total: item?.total,
      type: item?.type,
    });
  };

  return (
    <Pressable
      onPress={handlePress}
      style={styles.shadowStyle}
      className="bg-white mb-2 w-full rounded-full flex-row justify-between items-center py-3 px-4">
      <View className="flex-row items-center">
        {item?.type === 'Debit' ? (
          <View className="w-11 h-11 p-2.5 mr-2 rounded-2xl justify-center bg-[#ff7ccb33] items-center ">
            <DebitTransactionIconSvg />
          </View>
        ) : (
          <View className="w-11 h-11 p-2.5 mr-2 rounded-2xl justify-center bg-[#32f9001a] items-center ">
            <CreditTransactionIconSvg />
          </View>
        )}
        <View className="flex-1">
          <View className={'flex-1 flex-row justify-between'}>
            <Text>
              {item?.type === 'Debit' ? 'Debit alert!' : 'Credit alert!'}
            </Text>
            <Text className="font-[Lato]  text-[#555] text-xs">
              {item?.date}
            </Text>
          </View>
          {/*<RNText>*/}
          <Text className="text-xs mb-2">{`Your account has been ${
            item?.type === 'Debit' ? 'debited' : 'credited'
          } with ${item?.amount} `}</Text>
          <Text className={'text-accent text-xs'}>Click to view details</Text>
          {/*</RNText>*/}
        </View>
      </View>
    </Pressable>
  );
};

export default SingleNotificationComponent;
