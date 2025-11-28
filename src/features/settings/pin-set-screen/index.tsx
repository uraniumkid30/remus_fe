import AuthPages from '@features/auth/components/auth-pages';
import PincodeInput from '@shared/components/pincode-input';
import PrimaryButton from '@shared/components/primary-button';
import React, { useState } from 'react';
import { Text, View } from 'react-native';

const PinSetScreen = ({ navigation, route }) => {
  const [currentPin, setCurrentPin] = useState('');
  const [currentPasskey, setCurrentPasskey] = useState('');
  const [newPin, setNewPin] = useState('');
  const [newPasskey, setNewPasskey] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [confirmPasskey, setConfirmPasskey] = useState('');
  const screenType = route?.params?.type;
  console.log(' PIN SCREEN TYPE', screenType);

  const handleVerifyPin = () => {
    navigation.setParams({ type: 'forgot' });
  };
  const handleVerifyPassKey = () => {
    navigation.setParams({ type: 'passKeyCreate' });
  };

  const handleContinue = () => {};

  const pageMapping = {
    forgot: 'pinSet',
    change: 'pinChange',
    passKeyChange: 'passKeyChange',
    passKeyCreate: 'createPasskey',
  };

  const buttonMapping = {
    forgot: 'Continue',
    change: 'Verify',
    passKeyChange: 'Verify',
    passKeyCreate: 'Continue',
  };
  const buttonHandleMapping = {
    forgot: handleContinue,
    change: handleVerifyPin,
    passKeyChange: handleVerifyPassKey,
    passKeyCreate: handleContinue,
  };

  return (
    <AuthPages type={pageMapping[screenType]}>
      <View className="w-full px-5 pt-12">
        {screenType === 'change' && (
          <PincodeInput
            hidden={true}
            value={currentPin}
            setValue={setCurrentPin}
          />
        )}
        {screenType === 'passKeyChange' && (
          <PincodeInput
            hidden={true}
            value={currentPasskey}
            setValue={setCurrentPasskey}
          />
        )}
        {screenType === 'forgot' && (
          <>
            <Text className="mb-3">Enter New Pin</Text>
            <PincodeInput hidden={true} value={newPin} setValue={setNewPin} />
            <Text className="mb-3">Renter New Pin</Text>
            <PincodeInput
              hidden={true}
              value={confirmPin}
              setValue={setConfirmPin}
            />
          </>
        )}
        {screenType === 'passKeyCreate' && (
          <>
            <Text className="mb-3">Enter New Passkey</Text>
            <PincodeInput hidden={true} value={newPasskey} setValue={setNewPasskey} />
            <Text className="mb-3">Renter New Passkey</Text>
            <PincodeInput
              hidden={true}
              value={confirmPasskey}
              setValue={setConfirmPasskey}
            />
          </>
        )}

        <View className={'h-12'} />

        <PrimaryButton
          gradient={true}
          handlePress={buttonHandleMapping[screenType]}
          text={buttonMapping[screenType]}
        />
      </View>
    </AuthPages>
  );
};

export default PinSetScreen;
