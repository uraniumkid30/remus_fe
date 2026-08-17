import React, {useState} from 'react';
import {View} from 'react-native';
import PhoneInput from '@shared/components/phone-input';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import AuthPages from '../components/auth-pages';
import Text from '@shared/components/text-component';
import PrimaryButton from '@shared/components/primary-button';
import styles from './styles';
import {authService} from '@services/authService';
import StatusBottomSheet from '@shared/components/status-bottom-sheet';
import {RootState, useAppSelector} from '@shared/state/store';

const VerifyBVN = ({navigation}) => {
  const email = useAppSelector((state: RootState) => state.auth.pendingEmail) ?? '';

  const [bvn, setBvn] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorVisible, setErrorVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmitBVN = async () => {
    if (!bvn || bvn.length < 10) {
      setErrorMessage('Please enter a valid 10-digit BVN');
      setErrorVisible(true);
      return;
    }

    try {
      setIsLoading(true);
      await authService.bvnVerification({email, bvn});
      navigation.navigate('CreatePasskeyScreen');
    } catch (error: any) {
      setErrorMessage(error.message);
      setErrorVisible(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AuthPages type="verifyBVN">
        <KeyboardAwareScrollView
          className="w-full px-5 pt-12"
          contentContainerStyle={{flexGrow: 1}}
          keyboardShouldPersistTaps="handled">
          <PhoneInput
            onChangeText={setBvn}
            value={bvn}
            isBVN={true}
            placeholder="0134567654"
          />
          <Text>
            Don't have BVN handy? Dial <Text style={styles.code}>*565*0#</Text> to get it
          </Text>
          <View className="h-12" />

          <PrimaryButton
            gradient={true}
            text={isLoading ? 'Verifying...' : 'Continue'}
            handlePress={handleSubmitBVN}
          />
        </KeyboardAwareScrollView>
      </AuthPages>

      <StatusBottomSheet
        modalVisible={errorVisible}
        setModalVisible={setErrorVisible}
        status="failed"
        statusMessage="BVN Verification Failed"
        statusDescription={errorMessage}
        setAction={() => setErrorVisible(false)}
      />
    </>
  );
};

export default VerifyBVN;