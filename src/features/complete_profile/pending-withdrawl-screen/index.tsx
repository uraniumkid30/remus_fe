import React from 'react';
import styles from './styles';
import PageWrapper from '@shared/components/page-wrapper';
import {Image, Pressable, Text, View} from 'react-native';
import {SuccessIcon} from '@assets/images';
import PrimaryButton from '@shared/components/primary-button';
import SecondaryButton from '@shared/components/secondary-button';

const PendingWithdrawalScreen = ({navigation, route}) => {
  const isPayment = route?.params?.isPayment;
  const handleRequest = () => {
    navigation.navigate('Receipt', {
      title: 'Your Request status',
      name: 'Ngozi Rachael',
      date: '12.06.2023',
      time: '10:22 AM',
      amount: '10,000',
      transactionId: 'Rem308427',
      status: 'Paid',
      charges: '500',
      description: 'Groceries',
      total: '10,000',
      type: 'withdraw',
    });
  };
  return (
    <PageWrapper
      title={''}
      subtitle=""
      showBackArrow={true}
      leftContent={
        <Pressable onPress={() => {}}>
          <Text style={styles.closeText}>Close</Text>
        </Pressable>
      }>
      <View style={styles.contentContainer}>
        <View style={styles.submodalContainer}>
          <Image source={SuccessIcon} style={styles.imageSize} />

          <Text style={styles.successmodalText}>
            {isPayment
              ? 'Payment successful!'
              : 'Withdrawal request is pending!'}
          </Text>
          <View style={{paddingHorizontal: 40}}>
            <Text style={styles.statusDescription}>
              {isPayment ? '' : 'Withdrawal request is pending!'}
              {isPayment
                ? 'N 10,000 is successfully sent to\n' + 'Ngozi Rachael'
                : 'Your request for withdraw would be approved in 24 hours'}
            </Text>
          </View>
        </View>
        <View style={styles.button}>
          <PrimaryButton
            gradient={true}
            handlePress={handleRequest}
            text={isPayment ? 'View receipt' : 'View request status'}
          />
          {isPayment && (
            <>
              <View className={'h-6'} />
              <SecondaryButton
                shouldHaveFlex={false}
                text={'Go back home'}
                handlePress={() =>
                  navigation.navigate('Tabs', {
                    screen: 'Home',
                  })
                }
              />
            </>
          )}
        </View>
      </View>
    </PageWrapper>
  );
};

export default PendingWithdrawalScreen;
