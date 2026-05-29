import React, {useState} from 'react';
import {Platform, View} from 'react-native';
import AuthPages from '@features/auth/components/auth-pages';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import PasswordComponent from '@features/auth/components/password-component';
import Text from '@shared/components/text-component';
import SecondaryButton from '@shared/components/secondary-button';
import FingerprintComponent from '@shared/components/fingerprint-component';
import FaceIdComponent from '@shared/components/faceId-component';

const SignInOptionsScreen = ({route}) => {
  const phoneNumber: string = route?.params?.phoneNumber ?? '';
  const [selectedOption, setSelectedOption] = useState<
    'fingerprint' | 'passkey' | 'faceId'
  >('passkey');

  const handlePasskeySubmit = (value: string) => {
    console.log(value);
  };
  return (
    <AuthPages type="signInOptions">
      <KeyboardAwareScrollView
        className="w-full flex-1 px-5 pt-7 pb-12"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{flexGrow: 1}}>
        <View
          className={`${
            selectedOption !== 'passkey'
              ? 'justify-center items-center'
              : 'pt-4'
          } flex-1 `}>
          {selectedOption === 'fingerprint' && <FingerprintComponent />}
          {selectedOption === 'faceId' && <FaceIdComponent />}
          {selectedOption === 'passkey' && <PasswordComponent phoneNumber={phoneNumber} />}
        </View>

        <View className="mt-auto">
          <Text className="text-[#9D9D9D] mb-5 text-center"> or</Text>
          {selectedOption !== 'faceId' && Platform.OS === 'ios' && (
            <View className="mb-5">
              <SecondaryButton
                text="Sign In with face ID"
                handlePress={() => setSelectedOption('faceId')}
              />
            </View>
          )}
          {selectedOption !== 'fingerprint' && Platform.OS === 'android' && (
            <View className="mb-5">
              <SecondaryButton
              shouldHaveFlex={false}
                text="Sign In with fingerprint"
                handlePress={() => setSelectedOption('fingerprint')}
              />
            </View>
          )}
          {selectedOption !== 'passkey' && (
            <View className="mb-5">
              <SecondaryButton
                shouldHaveFlex={false}
                text="Sign In with Pass Key"
                handlePress={() => setSelectedOption('passkey')}
              />
            </View>
          )}
        </View>
      </KeyboardAwareScrollView>
    </AuthPages>
  );
};

export default SignInOptionsScreen;
