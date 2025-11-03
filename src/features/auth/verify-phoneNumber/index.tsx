import {useState} from 'react';
import AuthPages from '../components/auth-pages';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import React from 'react';
import PincodeInput from '@shared/components/pincode-input';
import {View} from 'react-native';
import PrimaryButton from '@shared/components/primary-button';

const VerifyPhoneNumber = ({navigation}) => {
  const [OTP, setOTP] = useState('');

  const handleOtpSubmit = () => {
    console.log(OTP);
    navigation.navigate('FaceVerification');
  };

  return (
    <AuthPages type="verifyPhoneNumber">
      <KeyboardAwareScrollView
        className="w-full px-5 pt-12"
        contentContainerStyle={{flexGrow: 1}}
        keyboardShouldPersistTaps="handled">
        <PincodeInput
          hidden={true}
          value={OTP}
          setValue={setOTP}
          isOtp
        />
        <View className="h-14" />
        <PrimaryButton
          gradient={true}
          text={'Verify'}
          handlePress={handleOtpSubmit}
        />
      </KeyboardAwareScrollView>
    </AuthPages>
  );
};

export default VerifyPhoneNumber;
