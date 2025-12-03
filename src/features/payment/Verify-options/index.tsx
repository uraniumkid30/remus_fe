import React, {useEffect, useState} from 'react';
import {Platform, View} from 'react-native';
import FingerprintComponent from '@shared/components/fingerprint-component';
import FaceIdComponent from '@shared/components/faceId-component';
import Text from '@shared/components/text-component';
import SecondaryButton from '@shared/components/secondary-button';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import VerifyPINComponent from '@shared/components/verify-PIN-component';
import PageWrapper from '@shared/components/page-wrapper';

const VerifyOptions = ({navigation, route}) => {
  const [selectedOption, setSelectedOption] = useState<
    'fingerprint' | 'passkey' | 'faceId'
  >('passkey');
  const [title, setTitle] = useState<string>('');
  const [subTitle, setSubTitle] = useState<string>('');

  const screenType = route?.params?.screen

  useEffect(() => {
    if (selectedOption === 'faceId'){
      setTitle('Verify with Face ID');
      setSubTitle('Verify with face ID to complete payment');
    } else if (selectedOption === 'passkey'){
      setTitle('Verify with Passkey');
      setSubTitle('Verify with Remus Passkey to complete payment');
    } else {
      setTitle('Verify with Fingerprint');
      setSubTitle('Verify your fingerprint to complete payment');
    }
  }, [selectedOption]);

  return (
    <PageWrapper
    title={title} subtitle={subTitle}>
    <KeyboardAwareScrollView
      className="w-full flex-1 px-5 pt-7 pb-12"
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{flexGrow: 1}}>
      <View
        className={`${
          selectedOption !== 'passkey' ? 'justify-center items-center' : 'pt-4'
        } flex-1 `}>
        {selectedOption === 'fingerprint' && <FingerprintComponent />}
        {selectedOption === 'faceId' && <FaceIdComponent />}
        {selectedOption === 'passkey' && <VerifyPINComponent />}
      </View>

      <View className="mt-auto">
        <Text className="text-[#9D9D9D] mb-5 text-center"> or</Text>
        {selectedOption !== 'faceId' && Platform.OS === 'ios' && (
          <View className="mb-5">
            <SecondaryButton
              text="Verify with face ID"
              handlePress={() => setSelectedOption('faceId')}
            />
          </View>
        )}
        {selectedOption !== 'fingerprint' && Platform.OS === 'android' && (
          <View className="mb-5">
            <SecondaryButton
              text="Verify with fingerprint"
              handlePress={() => setSelectedOption('fingerprint')}
            />
          </View>
        )}
        {selectedOption !== 'passkey' && (
          <View className="mb-5">
            <SecondaryButton
              text="Verify with Pass Key"
              handlePress={() => setSelectedOption('passkey')}
            />
          </View>
        )}
      </View>
    </KeyboardAwareScrollView>
    </PageWrapper>
  );
};

export default VerifyOptions;
