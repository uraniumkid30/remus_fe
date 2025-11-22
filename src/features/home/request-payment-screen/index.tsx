import { Text, View } from 'react-native';
import React, { useState } from 'react';
import PageWrapper from '@shared/components/page-wrapper';
import InputFieldWithLabel from '@shared/components/input-field-with-label';
import { SvgXml } from 'react-native-svg';
import { transactionIDIcon } from '@assets/svgs/SvgConstants';
import styles from './styles';
import PrimaryButton from '@shared/components/primary-button';

const RequestPaymentScreen = ({navigation}) => {
  const [amount, setAmount] = useState('');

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
          <View style={styles.mainView}>
            <View style={styles.transactionView}>
              <SvgXml xml={transactionIDIcon} />
              <Text style={styles.transactionText}>Transaction ID</Text>
            </View>
            <Text style={styles.remText}>Rem308427</Text>
          </View>
        </View>
        <PrimaryButton
          gradient={true}
          text={'Generate QR code'}
          handlePress={() => {navigation.navigate('QRCodeGenerated', {screenType: 'request'})}}
        />
      </View>
    </PageWrapper>
  );
};

export default RequestPaymentScreen;
