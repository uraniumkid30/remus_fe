import React, {useState} from 'react';
import AuthPages from '../components/auth-pages';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import PasswordInput from '@shared/components/password-input';
import {Text, View} from 'react-native';
import Button from '@shared/components/button';
import CheckBox from '@react-native-community/checkbox';
import styles from './styles';
import {authService} from '@services/authService';
import StatusBottomSheet from '@shared/components/status-bottom-sheet';
import {RootState, useAppDispatch, useAppSelector} from '@shared/state/store';
import {setHasDoneOnboarding} from '@features/auth/slices/appState';

const CreatePasskeyScreen = ({navigation}) => {
  const dispatch = useAppDispatch();
  const email = useAppSelector((state: RootState) => state.auth.pendingEmail) ?? '';

  const [isChecked, setChecked] = useState(false);
  const [key, setKey] = useState('');
  const [confirmKey, setConfirmKey] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorVisible, setErrorVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const reset = () => {
    setKey('');
    setConfirmKey('');
    setChecked(false);
  };

  const handleCreatePasskey = async () => {
    if (!key || !confirmKey) {
      setErrorMessage('Please fill in both passkey fields');
      setErrorVisible(true);
      return;
    }
    if (key !== confirmKey) {
      setErrorMessage('Passkeys do not match');
      setErrorVisible(true);
      return;
    }
    if (!isChecked) {
      setErrorMessage('Please accept the Terms of Service and Privacy Policy');
      setErrorVisible(true);
      return;
    }

    try {
      setIsLoading(true);
      await authService.setPasskey({passphrase: key, email});
      reset();
      dispatch(setHasDoneOnboarding(true));
      navigation.navigate('SignIn');
    } catch (error: any) {
      setErrorMessage(error.message);
      setErrorVisible(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AuthPages type="createPasskey">
        <KeyboardAwareScrollView
          className="w-full px-5 pt-7 pb-7 font-[Lato]"
          contentContainerStyle={{flexGrow: 1}}
          keyboardShouldPersistTaps="handled">
          <PasswordInput
            onChangeText={setKey}
            value={key}
            placeholder="create passkey"
            maxLength={4}
          />
          <PasswordInput
            onChangeText={setConfirmKey}
            value={confirmKey}
            placeholder="re-enter passkey"
            maxLength={4}
          />

          <View className="flex-row items-center mb-7">
            <CheckBox
              tintColors={{true: '#1077FF', false: '#9D9D9D'}}
              value={isChecked}
              onValueChange={setChecked}
            />
            <Text
              lineBreakMode="middle"
              numberOfLines={3}
              style={{color: '#9D9D9D', fontFamily: 'Lato'}}>
              I agree to the{' '}
              <Text style={{color: '#1077FF'}}>Term of Service</Text> and{' '}
              <Text style={{color: '#1077FF'}}>Privacy Policy</Text>
            </Text>
          </View>

          <Button
            variant={'primary'}
            label={isLoading ? 'Loading...' : 'Sign Up'}
            onPress={handleCreatePasskey}
          />
        </KeyboardAwareScrollView>
      </AuthPages>

      <StatusBottomSheet
        modalVisible={errorVisible}
        setModalVisible={setErrorVisible}
        status="failed"
        statusMessage="Failed to Set Passkey"
        statusDescription={errorMessage}
        setAction={() => setErrorVisible(false)}
      />
    </>
  );
};

export default CreatePasskeyScreen;
