import React from 'react';
import styles from './styles';
import PageWrapper from '@shared/components/page-wrapper';
import {Image, Pressable, Text, View} from 'react-native';
import {SuccessIcon} from '@assets/images';
import PrimaryButton from '@shared/components/primary-button';
import SecondaryButton from '@shared/components/secondary-button';

const formatMoney = (value?: string | number | null) => {
  if (value === undefined || value === null || value === '') {
    return '0.00';
  }
  const num = typeof value === 'number' ? value : parseFloat(value);
  if (isNaN(num)) {
    return String(value);
  }
  return num.toLocaleString('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

const PendingWithdrawalScreen = ({navigation, route}) => {
  const isPayment = route?.params?.isPayment;
  const transaction = route?.params?.transaction;
  const recipientName = route?.params?.recipientName;
  const description = route?.params?.description;

  const amountValue = transaction?.amount ?? route?.params?.amount;
  const formattedAmount = formatMoney(amountValue);
  const dateObj = transaction?.transaction_date
    ? new Date(transaction.transaction_date)
    : null;
  const successDescription =
    isPayment && transaction
      ? `N ${formattedAmount} is successfully sent to\n${recipientName || 'Remus'}`
      : isPayment
      ? 'Your payment was completed successfully'
      : 'Your request for withdraw would be approved in 24 hours';

  const handleRequest = () => {
    // Real transaction details (QR payment / transfer) when available, otherwise
    // fall back to the withdrawal request status receipt.
    if (transaction) {
      navigation.navigate('Receipt', {
        title: 'Transaction Receipt',
        name: recipientName || 'Remus User',
        date: dateObj ? dateObj.toLocaleDateString('en-GB') : '',
        time: dateObj
          ? dateObj.toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
            })
          : '',
        amount: formattedAmount,
        transactionId: transaction.transaction_id ?? transaction.id ?? '—',
        status: transaction.status === 'successful' ? 'Paid' : transaction.status,
        charges: formatMoney(transaction.fee ?? transaction.metadata?.fee ?? 0),
        description: description || 'QR Payment',
        total: formatMoney(transaction.amount_paid ?? amountValue),
        type: 'Debit',
      });
      return;
    }

    navigation.navigate('Receipt', {
      title: 'Your Request status',
      name: recipientName || 'Wallet Top Up',
      date: '',
      time: '',
      amount: formattedAmount,
      transactionId: '—',
      status: 'Paid',
      charges: '0.00',
      description: description || '—',
      total: formattedAmount,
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
            <Text style={styles.statusDescription}>{successDescription}</Text>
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
