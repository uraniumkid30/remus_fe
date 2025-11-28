import AuthPages from '@features/auth/components/auth-pages';
import PincodeInput from '@shared/components/pincode-input';
import PrimaryButton from '@shared/components/primary-button';
import React from 'react';
import { useState } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const VerifyOtp = ({ navigation, route }) => {
  const [OTP, setOTP] = useState('');

  const screenType = route?.params?.type;

  console.log("OTP SCREEN TYPE", screenType);
  

  const handleVerifyOtpKey = () => {
    console.log(OTP);
    navigation.navigate('PinSetScreen', { type: 'passKeyChange' });
  };

  const handleOtpSubmit = () => {
    console.log(OTP);
    navigation.navigate('PinSetScreen', {
      type: screenType === 'pin' ? 'forgot' : 'change',
    });
  };

  return (
    <AuthPages type="verifyOtp">
      <KeyboardAwareScrollView
        className="w-full px-5 pt-12"
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <PincodeInput
          hidden={true}
          value={OTP}
          setValue={setOTP}
          isOtp
          // maskValue={'*'}
        />
        {/*<PincodeInput passKey={OTP} setPassKey={setOTP} />*/}
        <View className="h-14" />
        <PrimaryButton
          gradient={true}
          text={'Verify'}
          handlePress={
            screenType === 'pin' ? handleOtpSubmit : handleVerifyOtpKey
          }
        />
      </KeyboardAwareScrollView>
    </AuthPages>
  );
};

export default VerifyOtp;
