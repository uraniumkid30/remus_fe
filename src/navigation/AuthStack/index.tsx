import CreatePasskeyScreen from '@features/auth/create-passkey';
import FaceVerification from '@features/auth/face-verification';
import ForgotPasskey from '@features/auth/forgot-passkey';
import OnboardingScreens from '@features/auth/onboarding-screens';
import ResetPasskey from '@features/auth/reset-passkey';
import SignInOptionsScreen from '@features/auth/signIn-options-screen';
import SignInScreen from '@features/auth/signIn-screen';
import SignupScreen from '@features/auth/signup-screen';
import VerifyBVN from '@features/auth/verify-BVN';
import VerifyOtp from '@features/auth/verify-otp';
import VerifyPhoneNumber from '@features/auth/verify-phoneNumber';
import ComponentTestScreen from '@shared/components/component-test-screen';
import store, { RootState } from '@shared/state/store';

export type AuthStackParamList = {
  OnboardingScreens: undefined;
};

const hasDoneOnboarding = (store.getState() as RootState)?.appState?.hasDoneOnboarding;

export const AuthScreens = [
  ...(hasDoneOnboarding
    ? [
        { name: 'SignInOptions', component: SignInOptionsScreen, options: { headerShown: false } },
        { name: 'OnboardingScreens', component: OnboardingScreens, options: { headerShown: false } },
      ]
    : [
        { name: 'OnboardingScreens', component: OnboardingScreens, options: { headerShown: false } },
        { name: 'SignInOptions', component: SignInOptionsScreen, options: { headerShown: false } },
      ]
  ),
  { name: 'SignupScreen', component: SignupScreen, options: { headerShown: false } },
  { name: 'VerifyOTP', component: VerifyOtp, options: { headerShown: false } },
  { name: 'VerifyBVN', component: VerifyBVN, options: { headerShown: false } },
  { name: 'VerifyPhoneNumber', component: VerifyPhoneNumber, options: { headerShown: false } },
  { name: 'FaceVerification', component: FaceVerification, options: { headerShown: false } },
  { name: 'CreatePasskeyScreen', component: CreatePasskeyScreen, options: { headerShown: false } },
  { name: 'SignIn', component: SignInScreen, options: { headerShown: false } },
  { name: 'ForgotPasskey', component: ForgotPasskey, options: { headerShown: false } },
  { name: 'ResetPasskey', component: ResetPasskey, options: { headerShown: false } },
  { name: 'Test', component: ComponentTestScreen, options: { headerShown: false } },
];
