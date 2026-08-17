import {useState} from 'react';
import AuthPages from '../components/auth-pages';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import React from 'react';
import PincodeInput from '@shared/components/pincode-input';
import {View} from 'react-native';
import PrimaryButton from '@shared/components/primary-button';
import {authService} from '@services/authService';
import StatusBottomSheet from '@shared/components/status-bottom-sheet';
import {RootState, useAppSelector} from '@shared/state/store';

const VerifyPhoneNumber = ({navigation}) => {
  const email = useAppSelector((state: RootState) => state.auth.pendingEmail) ?? '';

  const [OTP, setOTP] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorVisible, setErrorVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleOtpSubmit = async () => {
    if (!OTP || OTP.length < 6) {
      setErrorMessage('Please enter the complete verification code');
      setErrorVisible(true);
      return;
    }

    try {
      setIsLoading(true);
      await authService.confirmRegistration({pin: OTP, email});
      navigation.navigate('FaceVerification');
    } catch (error: any) {
      setErrorMessage(error.message);
      setErrorVisible(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AuthPages type="verifyPhoneNumber">
        <KeyboardAwareScrollView
          className="w-full px-5 pt-12"
          contentContainerStyle={{flexGrow: 1}}
          keyboardShouldPersistTaps="handled">
          <PincodeInput
            hidden={false}
            value={OTP}
            cellCount={6}
            setValue={setOTP}
            isOtp
          />
          <View className="h-14" />
          <PrimaryButton
            gradient={true}
            text={isLoading ? 'Verifying...' : 'Verify'}
            handlePress={handleOtpSubmit}
          />
        </KeyboardAwareScrollView>
      </AuthPages>

      <StatusBottomSheet
        modalVisible={errorVisible}
        setModalVisible={setErrorVisible}
        status="failed"
        statusMessage="Verification Failed"
        statusDescription={errorMessage}
        setAction={() => setErrorVisible(false)}
      />
    </>
  );
};

export default VerifyPhoneNumber;
