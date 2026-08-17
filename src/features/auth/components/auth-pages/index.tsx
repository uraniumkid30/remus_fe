import React, { ReactElement } from 'react';
import styles from './styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import AuthHeader from '@features/auth/components/auth_header';
import AuthFooter from '@features/auth/components/auth-footer';

export interface IAuthPages {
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
    | 'pinSet'
    | 'pinChange'
    | 'passKeySet'
    | 'passKeyChange'
    | 'verifyPhoneNumber'
    | 'verifyFace'
    | 'createPasskey';
  children: ReactElement;
}

const AuthPages = ({ children, type }: IAuthPages) => {
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <AuthHeader type={type} />
      {children}
      {type !== 'forgotPasskey' &&
        type !== 'resetPasskey' &&
        type !== 'kyc' &&
        type !== 'linkNin' &&
        type !== 'pinSet' &&
        type !== 'pinChange' &&
        type !== 'passKeySet' &&
        type !== 'passKeyChange' &&
        type !== 'verifyFace' && <AuthFooter type={type} />}
    </SafeAreaView>
  );
};

export default AuthPages;
