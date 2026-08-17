import { View } from 'react-native';
import React, { useState } from 'react';
import { showMessage } from 'react-native-flash-message';
import PageWrapper from '@shared/components/page-wrapper';
import InputFieldWithLabel from '@shared/components/input-field-with-label';
import styles from './styles';
import PrimaryButton from '@shared/components/primary-button';
import { walletService } from '@services/walletService';

const RequestPaymentScreen = ({navigation}) => {
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!amount || Number(amount) <= 0) {
      showMessage({
        message: 'Enter an amount',
        description: 'Please enter the amount you want to request.',
        type: 'warning',
      });
      return;
    }
    try {
      setIsLoading(true);
      const {data} = await walletService.requestPayment({amount: Number(amount)});
      navigation.navigate('QRCodeGenerated', {
        screenType: 'request',
        qrImage: data.qr_image,
        code: data.code,
        amount,
      });
    } catch (error: any) {
      showMessage({
        message: 'Could not generate QR code',
        description: error?.message ?? 'Please try again.',
        type: 'danger',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageWrapper
      title={'Request Payment'}
      subtitle={
        'Recipients who scans the generated QR code will see the requested amount.'
      }
    >
      <View style={styles.mainContainer}>
        <View>
          <InputFieldWithLabel
            keyboardType={'numeric'}
            value={amount}
            placeholder={'0000'}
            onChangeText={setAmount}
            label={'Enter requested amount'}
            currency="₦"
          />
        </View>
        <PrimaryButton
          gradient={true}
          text={isLoading ? 'Generating...' : 'Generate QR code'}
          handlePress={handleGenerate}
        />
      </View>
    </PageWrapper>
  );
};

export default RequestPaymentScreen;
