import AuthPages from '@features/auth/components/auth-pages';
import PincodeInput from '@shared/components/pincode-input';
import PrimaryButton from '@shared/components/primary-button';
import React, { useState } from 'react';
import { Text, View } from 'react-native';

const PinSetScreen = ({ navigation, route }) => {
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const screenType = route?.params?.type;

  const handleVerify = () => {
    navigation.setParams({ type: 'forgot' });
  };

  const handleContinue = () => {};

  return (
    <AuthPages type={screenType === 'forgot' ? 'pinSet' : 'pinChange'}>
      <View className="w-full px-5 pt-12">
        {screenType === 'change' && (
          <PincodeInput
            hidden={true}
            value={currentPin}
            setValue={setCurrentPin}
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

        <View className={'h-12'} />

        <PrimaryButton
          gradient={true}
          handlePress={screenType === 'forgot' ? handleContinue : handleVerify}
          text={screenType === 'forgot' ? 'Continue' : 'Verify'}
        />
      </View>
    </AuthPages>
  );
};

export default PinSetScreen;
