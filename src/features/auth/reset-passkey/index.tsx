import React, {useState} from 'react';
import {View} from 'react-native';
import AuthPages from '@features/auth/components/auth-pages';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import Text from '@shared/components/text-component';
import PasswordInput from '@shared/components/password-input';
import PrimaryButton from '@shared/components/primary-button';
import PincodeInput from '@shared/components/pincode-input';

const ResetPasskey = ({navigation}) => {
  const [passkey, setPasskey] = useState('');
  const [confirmPasskey, setConfirmPasskey] = useState('');

  const handlePaskeyChange = () => {
    // TODO: implement logic to change passkey
    console.log(passkey);
    navigation.navigate('SignInOptions');
  };

  return (
    <AuthPages type="resetPasskey">
      <KeyboardAwareScrollView
        className="w-full px-5 pt-12"
        contentContainerStyle={{flexGrow: 1}}
        keyboardShouldPersistTaps="handled">
        <Text className="mb-3">Enter Passkey</Text>
        <PincodeInput hidden={true} value={passkey} setValue={setPasskey} />
        {/* <PasswordInput
          onChangeText={setPasskey}
          value={passkey}
          placeholder="select a new passkey..."
        /> */}
        {/* <View className='h-9'></View> */}
        <Text className="mb-3">Confirm Passkey</Text>
        <PincodeInput
          hidden={true}
          value={confirmPasskey}
          setValue={setConfirmPasskey}
        />
        {/* <PasswordInput
          onChangeText={setConfirmPasskey}
          value={confirmPasskey}
          placeholder="confirm your passkey..."
        /> */}

        <View className="h-14"></View>
        <PrimaryButton
          text="Continue"
          gradient={true}
          handlePress={handlePaskeyChange}
        />
      </KeyboardAwareScrollView>
    </AuthPages>
  );
};

export default ResetPasskey;
