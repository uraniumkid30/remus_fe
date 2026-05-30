import React, {useState} from 'react';
import {Pressable, View} from 'react-native';
import {useAppDispatch} from '@shared/state/store.ts';
import Text from '@shared/components/text-component';
import {useNavigation} from '@react-navigation/native';
import {login} from '@features/auth/slices/authSlice.ts';
import PrimaryButton from '@shared/components/primary-button';
import PincodeInput from '@shared/components/pincode-input';
import {authService} from '@services/authService';
import StatusBottomSheet from '@shared/components/status-bottom-sheet';
import {setWallet} from '@features/home/slices/walletSlice';
import {setProfile} from '@features/profile/slices/profileSlice';
import {setTier} from '@features/profile/slices/tierSlice';

interface Props {
  phoneNumber: string;
}

const PasswordComponent = ({phoneNumber}: Props) => {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();

  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorVisible, setErrorVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSignIn = async () => {
    if (!phoneNumber || !password) {
      setErrorMessage('Please enter your passkey');
      setErrorVisible(true);
      return;
    }

    try {
      setIsLoading(true);
      const response = await authService.login({
        username: phoneNumber,
        password,
      });
      const data = response.data;
      dispatch(
        login({
          id: data.id,
          username: data.username,
          token: data.tokens?.access,
          refreshToken: data.tokens?.refresh,
        }),
      );
      dispatch(setProfile({...data.profile, qr_image: data.qr?.qr_image}));
      dispatch(setWallet(data.wallet));
      dispatch(setTier({current_tier: data.current_tier, next_tier: data.next_tier}));
      setPassword('');
    } catch (error: any) {
      setErrorMessage(error.message);
      setErrorVisible(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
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

      <StatusBottomSheet
        modalVisible={errorVisible}
        setModalVisible={setErrorVisible}
        status="failed"
        statusMessage="Sign In Failed"
        statusDescription={errorMessage}
        setAction={() => setErrorVisible(false)}
      />
    </>
  );
};

export default PasswordComponent;
