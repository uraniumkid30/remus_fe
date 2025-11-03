import React, {useState} from 'react';
import {Pressable, View} from 'react-native';
import Text from '@shared/components/text-component';
import PrimaryButton from '@shared/components/primary-button';
import {useNavigation} from '@react-navigation/native';
import PincodeInput from '@shared/components/pincode-input';
import {RootState, useAppSelector} from '@shared/state/store.ts';

const VerifyPINComponent = () => {
  const navigation = useNavigation();
  const [pin, setPin] = useState<string>('');
  const [isLoading, setIsLoading] = useState();

  const onVerified = useAppSelector((store: RootState) => store.onPaymentVerify?.action);

  const handleVerifyPin = () => {
    console.log('PIN: ', pin);
    onVerified ? onVerified() : console.log("Verified method not found")
  };

  return (
    <>
      <PincodeInput
        hidden={true}
        value={pin}
        setValue={setPin}
      />
      <Pressable
        onPress={() => navigation.navigate('ForgotPasskey')}
        className="self-end mb-7">
        <Text className="text-[#1077FF]">Forgot Passkey?</Text>
      </Pressable>
      <View className="h-7" />

      <PrimaryButton
        gradient={true}
        text={isLoading ? 'Loading....' : 'Verify'}
        handlePress={handleVerifyPin}
      />
    </>
  );
};

export default VerifyPINComponent;
