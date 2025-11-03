import React, {useState} from 'react';
import styles from './styles';
import {View} from 'react-native';
import InputFieldWithLabel from '@shared/components/input-field-with-label';
import TransactionDetailsCard from '@shared/components/transaction-detais-card';
import PrimaryButton from '@shared/components/primary-button';
import PageWrapper from '@shared/components/page-wrapper';
import {setVerifiedActionMethod} from '@features/payment/paymentSlices/onPaymentVerify.ts';
import {useAppDispatch} from '@shared/state/store.ts';

const AddFundPayment = ({navigation}) => {
  const [amount, setAmount] = useState<string>('');

  const dispatch = useAppDispatch();

  const handleClick = () => {
    dispatch(
      setVerifiedActionMethod(() =>
        navigation.navigate('PendingWithdrawalScreen', {isPayment: true}),
      ),
    );
    navigation.navigate('VerifyOptions');
  };

  return (
    <PageWrapper title={'Add Fund'}>
      <View>
        <InputFieldWithLabel
          keyboardType={'numeric'}
          value={amount}
          placeholder={'0000'}
          onChangeText={setAmount}
          label={'Amount to fund'}
          currency="₦"
        />
        <TransactionDetailsCard data={['Rem308427', 'Unpaid', 'N 50']} />
        <View style={styles.button}>
          <PrimaryButton
            gradient={true}
            handlePress={handleClick}
            text="Confirm payment"
          />
        </View>
      </View>
    </PageWrapper>
  );
};

export default AddFundPayment;
