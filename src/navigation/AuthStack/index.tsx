import LoginScreen from '@features/auth/login-screen';
import OnboardingScreens from '@features/auth/onboarding-screens';
import SignupScreen from '@features/auth/signup-screen';
import ComponentTestScreen from '@shared/components/component-test-screen';
import VerifyBVN from '@features/auth/verify-BVN';
import SignInScreen from '@features/auth/signIn-screen';
import SignInOptionsScreen from '@features/auth/signIn-options-screen';
import ForgotPasskey from '@features/auth/forgot-passkey';
import ResetPasskey from '@features/auth/reset-passkey';
import VerifyOtp from '@features/auth/verify-otp';
import VerifyPhoneNumber from '@features/auth/verify-phoneNumber';
import FaceVerification from '@features/auth/face-verification';
import CreatePasskeyScreen from '@features/auth/create-passkey';

export type AuthStackParamList = {
  LoginScreen: undefined;
};

export const AuthScreens = [
  { name: 'OnboardingScreens', component: OnboardingScreens, options: {headerShown:false} },
  { name: 'LoginScreen', component: LoginScreen, options: {headerShown:false} },
  { name: 'SignupScreen', component: SignupScreen, options: {headerShown:false} },
  { name: 'VerifyOTP', component: VerifyOtp, options: {headerShown:false} },
  { name: 'VerifyBVN', component: VerifyBVN, options: {headerShown:false} },
  { name: 'VerifyPhoneNumber', component: VerifyPhoneNumber, options: {headerShown:false} },
  { name: 'FaceVerification', component: FaceVerification, options: {headerShown:false} },
  { name: 'CreatePasskeyScreen', component: CreatePasskeyScreen, options: {headerShown:false} },
  { name: 'SignIn', component: SignInScreen, options: {headerShown:false} },
  { name: 'SignInOptions', component: SignInOptionsScreen, options: {headerShown:false} },
  { name: 'ForgotPasskey', component: ForgotPasskey, options: {headerShown:false} },
  { name: 'ResetPasskey', component: ResetPasskey, options: {headerShown:false} },
  { name: 'Test', component: ComponentTestScreen, options: {headerShown:false} },
];
