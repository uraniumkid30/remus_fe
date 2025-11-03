import React, {useState} from 'react';
import {View} from 'react-native';
import AuthPages from '@features/auth/components/auth-pages';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import PhoneInput from '@shared/components/phone-input';
import PrimaryButton from '@shared/components/primary-button';

const ForgotPasskey = ({navigation}) => {
  const [phoneNumber, setPhoneNumber] = useState('');

  const handlePress = () => {
    // TODO: send phone number to server and get OTP for verification.
    console.log(phoneNumber);
    navigation.navigate('VerifyOTP');
  };

  return (
    <AuthPages type="forgotPasskey">
      <KeyboardAwareScrollView
        className="w-full px-5 pt-12"
        contentContainerStyle={{flexGrow: 1}}
        keyboardShouldPersistTaps="handled">
        <PhoneInput
          onChangeText={setPhoneNumber}
          value={phoneNumber}
          placeholder="07023456789"
          type="phone"
        />
        <View className="h-12" />
        <PrimaryButton
          text="Get Code"
          gradient={true}
          handlePress={handlePress}
        />
      </KeyboardAwareScrollView>
    </AuthPages>
  );
};

export default ForgotPasskey;
