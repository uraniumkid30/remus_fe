import React from 'react';
import AuthPages from '../components/auth-pages';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import PrimaryButton from '@shared/components/primary-button';
import {Image, Text, View} from 'react-native';
import SecondaryButton from '@shared/components/secondary-button';
import {FaceVerificationImage} from '@assets/images';
import styles from './styles';

const FaceVerification = ({navigation}) => {
  const handleOtpSubmit = () => {
    navigation.navigate('VerifyBVN');
  };
  const handleCancel = () => {
    navigation.navigate('VerifyPhoneNumber');
  };

  return (
    <AuthPages type="verifyFace">
      <KeyboardAwareScrollView
        className="w-full px-5 pt-12"
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'space-evenly',
          //   alignItems: 'center',
        }}
        keyboardShouldPersistTaps="handled">
        <View className="items-center justify-center">
          <Text style={styles.faceText}>Please, Keep Face Stable</Text>
          <View className="h-12" />
          <Image
            source={FaceVerificationImage}
            className="w-50 h-48"
            resizeMode="contain"
          />
        </View>

        <View className="h-6" />
        <View>
          <PrimaryButton
            gradient={true}
            text={'Verify'}
            handlePress={handleOtpSubmit}
          />
          <View className="h-4" />
          <SecondaryButton
            handlePress={handleCancel}
            text={'Cancel'}
            shouldHaveFlex={false}
          />
        </View>
      </KeyboardAwareScrollView>
    </AuthPages>
  );
};

export default FaceVerification;
