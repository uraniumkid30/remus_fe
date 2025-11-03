import React, {useState} from 'react';
import {Pressable, View} from 'react-native';
import {
  RootState,
  useAppDispatch,
  useAppSelector,
} from '@shared/state/store.ts';
import PhoneInput from '@shared/components/phone-input';
import PasswordInput from '@shared/components/password-input';
import Text from '@shared/components/text-component';
import {useNavigation} from '@react-navigation/native';
import {login} from '@features/auth/slices/authSlice.ts';
import PrimaryButton from '@shared/components/primary-button';
import PincodeInput from '@shared/components/pincode-input';

const PasswordComponent = () => {
  const user = useAppSelector((state: RootState) => state.auth)?.user;
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  console.log('phone_number', user?.phone_number);

  const [phoneNumber, setPhoneNumber] = useState(user?.phone_number ?? '');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const reset = () => {
    setPassword('');
    setPhoneNumber('');
    setIsLoading(false);
  };

  const handleSignIn = async () => {
    console.log('logged password and phoneNumber', password, phoneNumber);
    dispatch(
      login({
        user: {
          name: 'James Iboris',
        },
        accessToken:
          'bjscdjbunjndsn8hu3n8chn8ccn83u892u9i2j3nd8n2d d2ii88jjjnd',
      }),
    );
    reset();
  };

  console.log('test', phoneNumber);

  return (
    <>
      {/* <PhoneInput
        onChangeText={setPhoneNumber}
        value={phoneNumber}
        placeholder={'07035467652'}
      />
      <PasswordInput
        onChangeText={setPassword}
        value={password}
        placeholder="your passkey..."
      /> */}

      <PincodeInput hidden={true} value={password} setValue={setPassword} />
      <Pressable
        onPress={() => navigation.navigate('ForgotPasskey')}
        className="self-end mb-7">
        <Text className="text-[#1077FF]">Forgot Passkey?</Text>
      </Pressable>
      <View className="h-7" />

      <PrimaryButton
        gradient={true}
        text={isLoading ? 'Loading....' : 'Sign In'}
        handlePress={handleSignIn}
      />
    </>
  );
};

export default PasswordComponent;
