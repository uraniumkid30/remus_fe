import React from 'react';
import {Pressable, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';

export interface IAuthType {
  type:
    | 'signInOptions'
    | 'signIn'
    | 'signUp'
    | 'forgotPasskey'
    | 'resetPasskey'
    | 'verifyOtp'
    | 'verifyBVN'
    | 'kyc'
    | 'linkNin'
    |'pinSet'
    |'pinChange'
    |'passKeySet'
    |'passKeyChange'
    | 'verifyPhoneNumber';
}

const AuthFooter = ({type}: IAuthType) => {
  const navigation = useNavigation();
  const menu = {
    signUp: {
      ctaText: 'Sign In',
      cta: () => navigation.navigate('SignInOptions'),
      text: 'Already have an account?',
    },
    createPasskey: {
      ctaText: 'Sign In',
      cta: () => navigation.navigate('SignInOptions'),
      text: 'Already have an account?',
    },
    signIn: {
      ctaText: 'Sign Up',
      cta: () => navigation.navigate('SignupScreen'),
      text: 'Don’t have an account? ',
    },
    signInOptions: {
      ctaText: 'Sign Up',
      cta: () => navigation.navigate('SignupScreen'),
      text: 'Don’t have an account? ',
    },
    verifyOtp: {
      ctaText: 'Contact Us',
      cta: () => navigation.navigate('SignInOptions'),
      text: 'Need help?',
    },
    verifyBVN: {
      ctaText: 'Contact Us',
      cta: () => navigation.navigate('SignInOptions'),
      text: 'Need help?',
    },
    verifyPhoneNumber: {
      ctaText: 'Contact Us',
      cta: () => navigation.navigate('SignInOptions'),
      text: 'Need help?',
    },
    pinSet: {
      ctaText: 'Contact Us',
      cta: () => navigation.navigate('SignInOptions'),
      text: 'Need help?',
    },
    pinChange: {
      ctaText: 'Contact Us',
      cta: () => navigation.navigate('SignInOptions'),
      text: 'Need help?',
    },
    passKeySet: {
      ctaText: 'Contact Us',
      cta: () => navigation.navigate('SignInOptions'),
      text: 'Need help?',
    },
    passKeyChange: {
      ctaText: 'Contact Us',
      cta: () => navigation.navigate('SignInOptions'),
      text: 'Need help?',
    },
  };

  const value = menu[type];

  return (
    <View
      className={
        'h-14 mt-auto flex-row justify-center items-center bg-[#A1E2F71A] '
      }>
      <Text className="text-[#000915] mr-2 font-[Lato]">{value.text} </Text>
      <Pressable onPress={value.cta}>
        <Text className="text-[#09F] mr-2 font-[Lato]">{value.ctaText}</Text>
      </Pressable>
    </View>
  );
};

export default AuthFooter;
