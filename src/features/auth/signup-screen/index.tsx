import React, {useState} from 'react';
import {View} from 'react-native';
import AuthPages from '@features/auth/components/auth-pages';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import NameInput from '@shared/components/name-input';
import PhoneInput from '@shared/components/phone-input';
import EmailInput from '@shared/components/email-input';
import Button from '@shared/components/button';
import {authService} from '@services/authService';
import StatusBottomSheet from '@shared/components/status-bottom-sheet';
import {useAppDispatch} from '@shared/state/store';
import {setPendingUser} from '@features/auth/slices/authSlice';

const SignupScreen = ({navigation}) => {
  const dispatch = useAppDispatch();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorVisible, setErrorVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const reset = () => {
    setEmail('');
    setFirstName('');
    setLastName('');
    setPhoneNumber('');
  };

  const handleSignUp = async () => {
    if (!firstName || !lastName || !phoneNumber) {
      console.log('Please fill in all required fields');
      setErrorMessage('Please fill in all required fields');
      setErrorVisible(true);
      return;
    }

    try {
      setIsLoading(true);
      await authService.register({
        phone_no: phoneNumber,
        first_name: firstName,
        last_name: lastName,
        email: email || undefined,
      });
      dispatch(setPendingUser({email, phoneNumber}));
      reset();
      navigation.navigate('VerifyPhoneNumber');
    } catch (error: any) {
      console.log("ERROR 1", error);
      console.log("ERROR 2", error.message);
      setErrorMessage(error.message);
      setErrorVisible(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AuthPages type="signUp">
        <KeyboardAwareScrollView
          className="w-full px-5 pt-7 pb-7 font-[Lato]"
          contentContainerStyle={{flexGrow: 1}}
          keyboardShouldPersistTaps="handled">
          <NameInput
            onChangeText={setFirstName}
            value={firstName}
            placeholder="First name"
            type={'name'}
          />
          <NameInput
            onChangeText={setLastName}
            value={lastName}
            placeholder="Last name"
            type={'name'}
          />
          <PhoneInput
            onChangeText={setPhoneNumber}
            value={phoneNumber}
            placeholder="07023456789"
            type="phone"
          />
          <EmailInput
            onChangeText={setEmail}
            value={email}
            placeholder="youremail@example.com (optional)"
          />

          <View className="flex-row items-center mb-7" />

          <Button
            variant={'primary'}
            label={isLoading ? 'Loading...' : 'Sign Up'}
            onPress={handleSignUp}
          />
        </KeyboardAwareScrollView>
      </AuthPages>

      <StatusBottomSheet
        modalVisible={errorVisible}
        setModalVisible={setErrorVisible}
        status="failed"
        statusMessage="Registration Failed"
        statusDescription={errorMessage}
        setAction={() => setErrorVisible(false)}
      />
    </>
  );
};

export default SignupScreen;
