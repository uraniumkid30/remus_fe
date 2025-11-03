import React, {useState} from 'react';
import {View} from 'react-native';
import PhoneInput from '@shared/components/phone-input';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import AuthPages from '../components/auth-pages';
import Button from '@shared/components/button';
import Text from '@shared/components/text-component';
import PrimaryButton from '@shared/components/primary-button';
import styles from './styles';

const VerifyBVN = ({navigation}) => {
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

  const handleSubmitBVN = async () => {
    setIsLoading(true);
    console.log('password and phone_number', values);
    navigation.navigate('CreatePasskeyScreen');
    reset();
    setIsLoading(false);
  };

  return (
    <AuthPages type="verifyBVN">
      <KeyboardAwareScrollView
        className="w-full px-5 pt-12"
        contentContainerStyle={{flexGrow: 1}}
        keyboardShouldPersistTaps="handled">
        <PhoneInput
          onChangeText={setPhoneNumber}
          value={phoneNumber}
          isBVN={true}
          placeholder="0134567654"
        />
        <Text>
          Don’t have BVN handy? Dial <Text style={styles.code}>*565*0#</Text> to get it
        </Text>
        <View className="h-12" />

        <PrimaryButton
          gradient={true}
          text={isLoading ? 'Loading....' : 'Continue'}
          handlePress={handleSubmitBVN}
        />

      </KeyboardAwareScrollView>
    </AuthPages>
  );
};

export default VerifyBVN;
