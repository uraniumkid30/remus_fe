import React from 'react';
import {Pressable, StatusBar, Text} from 'react-native';
import {IAuthType} from '@features/auth/components/auth-footer';
import {RootState, useAppSelector} from '@shared/state/store.ts';
import {useNavigation} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {SvgXml} from 'react-native-svg';
import {whiteBackArrow} from '@assets/svgs/SvgConstants.ts';
import { SafeAreaView } from 'react-native-safe-area-context';

const AuthHeader = ({type}: IAuthType) => {
  const navigation = useNavigation();
  const user = useAppSelector((state: RootState) => state.auth)?.user;

  const firstname =
    user?.firstname &&
    user?.firstname?.charAt(0).toUpperCase() + user?.firstname!.slice(1);
  // console.log('header', user?.email);

  const username = firstname ? firstname : 'back';
  // console.log('uernane', username);

  const menu = {
    signUp: {
      cta: 'Sign Up',
      text: 'Create an account. It won’t take your time',
      hasArrow: false,
    },
    signIn: {
      cta: 'Sign In',
      text: 'Enter your Phone number to continue',
      hasArrow: true,
    },
    signInOptions: {
      cta: `Welcome ${username}! `,
      text: 'Verify fingerprint, face ID or Passkey to access your account',
      hasArrow: false,
    },
    forgotPasskey: {
      cta: 'Forgot Passkey',
      text: 'Enter your Remus account phone number.',
      hasArrow: true,
    },
    verifyOtp: {
      cta: 'Verify OTP',
      text: 'Enter code sent to 07023456789 to verify',
      hasArrow: true,
    },
    verifyBVN: {
      cta: 'Verify BVN',
      text: 'Enter your Bank Verification Number to continue',
      hasArrow: true,
    },
    verifyPhoneNumber: {
      cta: 'Verify Phone number',
      text: 'Enter code sent to 07023456789 to verify',
      hasArrow: true,
    },
    verifyFace: {
      cta: 'Face verification',
      text: 'Look Into The Camera For Your Verification',
      hasArrow: true,
    },
    resetPasskey: {
      cta: 'Reset Passkey',
      text: 'Reset your Sign In Passkey',
      hasArrow: true,
    },
    kyc: {
      cta: 'Tell Us About Yourself',
      text: 'Provide the following information to help us understand you better',
      hasArrow: true,
    },
    linkNin: {
      cta: 'Link NIN',
      text: 'Submit Your NIN',
      hasArrow: true,
    },
    pinSet: {
      cta: 'Reset PIN',
      text: 'Reset your payment PIN',
      hasArrow: true,
    },
    pinChange: {
      cta: 'Confirm PIN',
      text: 'Enter Current PIN to continue',
      hasArrow: true,
    },
    passKeySet: {
      cta: 'Reset PIN',
      text: 'Reset your payment PIN',
      hasArrow: true,
    },
    passKeyChange: {
      cta: 'Confirm Passkey',
      text: 'Enter Current Passkey to continue',
      hasArrow: true,
    },
    createPasskey: {
      cta: 'Create Passkey',
      text: 'Create a secret 4-digit passkey for your acount',
      hasArrow: true,
    },
  };

  const value = menu[type];
  return (
    <LinearGradient
      colors={['#09F', '#007CCF']}
      start={{x: 0, y: 0.2}}
      end={{x: 1, y: 0.8}}
      locations={[0.2, 0.9]}
      className="rounded-b-[55px]">
      <SafeAreaView className="shrink-0 h-52 rounded-b-[55px] flex justify-center mx-7">
        {value.hasArrow && (
          <Pressable onPress={() => navigation.goBack()}>
            <SvgXml xml={whiteBackArrow} />
          </Pressable>
        )}
        <Text className="font-[Lato-700] font-bold text-white text-3xl mb-5 mt-3">
          {value.cta}
        </Text>
        <Text className="font-[Lato] text-white text-base">{value.text}</Text>

        <StatusBar barStyle={'light-content'} backgroundColor={'#007CCF'}/>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default AuthHeader;
