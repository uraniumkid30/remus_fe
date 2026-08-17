import React, {useState} from 'react';
import {View} from 'react-native';
import styles from './styles';
import Text from '@shared/components/text-component';
import PageWrapper from '@shared/components/page-wrapper';
import PincodeInput from '@shared/components/pincode-input';
import PrimaryButton from '@shared/components/primary-button';
import StatusBottomSheet from '@shared/components/status-bottom-sheet';
import {authService} from '@services/authService';

const PIN_LENGTH = 4;

const SetTransactionPin = ({navigation}) => {
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);
  const [errorVisible, setErrorVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSetPin = async () => {
    if (pin.length !== PIN_LENGTH || confirmPin.length !== PIN_LENGTH) {
      setErrorMessage(`Please enter and confirm your ${PIN_LENGTH}-digit PIN`);
      setErrorVisible(true);
      return;
    }
    if (pin !== confirmPin) {
      setErrorMessage('PINs do not match');
      setErrorVisible(true);
      return;
    }

    try {
      setIsLoading(true);
      await authService.updateProfile({user: {transaction_pin: pin}});
      setPin('');
      setConfirmPin('');
      setSuccessVisible(true);
    } catch (error: any) {
      setErrorMessage(error.message);
      setErrorVisible(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <PageWrapper
        title={'Set Transaction PIN'}
        subtitle={
          'Create a 4-digit PIN you will use to authorize transactions.'
        }>
        <View className={'w-full pt-7'}>
          <Text style={styles.label}>Enter PIN</Text>
          <PincodeInput hidden={true} value={pin} setValue={setPin} />

          <View className={'h-7'} />

          <Text style={styles.label}>Confirm PIN</Text>
          <PincodeInput
            hidden={true}
            value={confirmPin}
            setValue={setConfirmPin}
          />

          <View className={'h-12'} />

          <PrimaryButton
            gradient={true}
            text={isLoading ? 'Saving...' : 'Set PIN'}
            handlePress={handleSetPin}
          />
        </View>
      </PageWrapper>

      <StatusBottomSheet
        modalVisible={successVisible}
        setModalVisible={setSuccessVisible}
        status="success"
        statusMessage="Transaction PIN Set"
        statusDescription="Your transaction PIN has been set successfully."
        setAction={() => setSuccessVisible(false)}
        afterHide={() => navigation.goBack()}
      />
      <StatusBottomSheet
        modalVisible={errorVisible}
        setModalVisible={setErrorVisible}
        status="failed"
        statusMessage="Failed to Set PIN"
        statusDescription={errorMessage}
        setAction={() => setErrorVisible(false)}
      />
    </>
  );
};

export default SetTransactionPin;
