import React, {useState} from 'react';
import {View} from 'react-native';
import AuthPages from '@features/auth/components/auth-pages';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import PhoneInput from '@shared/components/phone-input';
import PrimaryButton from '@shared/components/primary-button';

const SignInScreen = ({navigation}) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = () => {
    if (!phoneNumber) return;
    setIsLoading(true);
    navigation.navigate('SignInOptions', {phoneNumber});
    setIsLoading(false);
  };

  return (
    <AuthPages type="signIn">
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
          gradient={true}
          text={isLoading ? 'Loading....' : 'Continue'}
          handlePress={handleSignIn}
        />
      </KeyboardAwareScrollView>
    </AuthPages>
  );
};

export default SignInScreen;
