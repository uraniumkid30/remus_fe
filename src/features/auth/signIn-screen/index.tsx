import React, {useState} from 'react';
import {View} from 'react-native';
import AuthPages from '@features/auth/components/auth-pages';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import PhoneInput from '@shared/components/phone-input';
import PasswordInput from '@shared/components/password-input';
import Button from '@shared/components/button';
import PrimaryButton from '@shared/components/primary-button';

const SignInScreen = ({navigation}) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  // const {} = useAuth();

  const values = {
    phone_number: phoneNumber,
    password,
  };

  const reset = () => {
    setPassword('');
    setPhoneNumber('');
  };

  const handleSignIn = async () => {
    setIsLoading(true);
    console.log('password and phone_number', values);
    navigation.navigate('SignInOptions');
    reset();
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
        {/* <PasswordInput
          onChangeText={setPassword}
          value={password}
          placeholder="your password..."
        /> */}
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
