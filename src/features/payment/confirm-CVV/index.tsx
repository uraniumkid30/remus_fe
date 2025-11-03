import React, {useState} from 'react';
import styles from './styles';
import {View} from 'react-native';
import PincodeInput from '@shared/components/pincode-input';
import PrimaryButton from '@shared/components/primary-button';
import PageWrapper from '@shared/components/page-wrapper';

const ConfirmCVV = () => {
  const [CVV, setCVV] = useState<string>('');

  const handleCVVSubmit = () => {
    console.log('CVV: ', CVV);
  };

  return (
    <PageWrapper
      title={'Confirm CVV'}
      subtitle={'CVV is the set of numbers at the back of your\n' +
        'debit card'}
    >
      <View style={styles.container}>
        <View className="h-10" />
        <PincodeInput
          hidden={true}
          value={CVV}
          cellCount={3}
          setValue={setCVV}
        />
        <View className="h-7" />
        <PrimaryButton
          gradient={true}
          text={'Confirm'}
          handlePress={handleCVVSubmit}
        />
      </View>
    </PageWrapper>
  );
};

export default ConfirmCVV;
