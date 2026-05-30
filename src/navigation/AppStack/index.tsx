import {TabsStackScreens} from '@navigation/Tabs';
import TransactionHistoryScreen from '@features/transaction_history/transaction-history-screen';
import AddBeneficiary from '@features/home/add-beneficiary';
import AllBeneficiaries from '@features/home/all-beneficiaries';
import UploadQrCode from '@features/home/upload-qrCode';
import Receipt from '@features/payment/receipt';
import CompleteRegistrationScreen from '@features/complete_profile/complete-registration';
import CardScreen from '@features/complete_profile/cards-screen';
import TellUsAllAboutYourself from '@features/complete_profile/tell-us-about-yourself-screen';
import AddWithdrawalAccount from '@features/complete_profile/add-withdrawal-account';
import AddNewCard from '@features/complete_profile/add-new-card';
import WithrawFunds from '@features/home/withdraw-funds';
import PendingWithdrawalScreen from '@features/complete_profile/pending-withdrawl-screen';
import ConfirmCVV from '@features/payment/confirm-CVV';
import PaymentMethods from '@features/payment/payment-methods';
import VerifyOptions from '@features/payment/Verify-options';
import PayFromHistory from '@features/payment/pay-from-history';
import AddFundMethod from '../../features/payment/add-fund-method';
import AddFundPayment from '@features/payment/add-fund-payment';
import NotificationsScreen from '@features/notifications/notifications-screen';
import ProfileScreen from '@features/profile/profile-screen';
import ProfileInformationScreen from '@features/profile/profile-information-screen';
import ChatScreen from '@features/home/chat-with-us';
import AllTiersScreen from '@features/profile/all-tiers-screen';
import RequestPaymentScreen from '@features/home/request-payment-screen';
import QRCodeGenerated from '@features/home/qr-code-generated';
import UpgradeTierScreen from '@features/profile/upgrade-tier';
import EditProileScreen from '@features/profile/edit-profile';
import SetTransactionPin from '@features/profile/set-transaction-pin';
import LinkNin from '@features/profile/link-nin';
import SettingsScreen from '@features/settings/settings-screen';
import EditLanguageScreen from '@features/settings/edit-language-screen';
import SigninSettingsScreen from '@features/settings/signin-settings-screen';
import PaymentPinSettingsScreen from '@features/settings/payment-pin-settings-screen';
import PrivacyPolicy from '@features/profile/privacy-policy';
import PinSetScreen from '@features/settings/pin-set-screen';
import VerifyOtp from '@features/settings/verify-otp';
import ContactUsScreen from '@features/profile/contact-us-screen';
import SelectAssociatedAccountScreen from '@features/home/add-money';

export type AppStackParamList = {
  Tabs: undefined;
  TransactionHistory: undefined;
};

export const AppScreens = [
  { name: 'Tabs', component: TabsStackScreens, options: {headerShown:false} },
  { name: 'TransactionHistory', component: TransactionHistoryScreen, options: {headerShown:false} },
  { name: 'AddBeneficiary', component: AddBeneficiary, options: {headerShown:false} },
  { name: 'AllBeneficiaries', component: AllBeneficiaries, options: {headerShown:false} },
  { name: 'UploadQrCode', component: UploadQrCode, options: {headerShown:false} },
  { name: 'Receipt', component: Receipt, options: {headerShown:false} },
  { name: 'CompleteRegistrationScreen', component: CompleteRegistrationScreen, options: {headerShown:false} },
  { name: 'CardScreen', component: CardScreen, options: {headerShown:false} },
  { name: 'TellUsAllAboutYourself', component: TellUsAllAboutYourself, options: {headerShown:false} },
  { name: 'AddWithdrawalAccount', component: AddWithdrawalAccount, options: {headerShown:false} },
  { name: 'AddNewCard', component: AddNewCard, options: {headerShown:false} },
  { name: 'WithrawFunds', component: WithrawFunds, options: {headerShown:false} },
  { name: 'PendingWithdrawalScreen', component: PendingWithdrawalScreen, options: {headerShown:false} },
  { name: 'ConfirmCVV', component: ConfirmCVV, options: {headerShown:false} },
  { name: 'PaymentMethods', component: PaymentMethods, options: {headerShown:false} },
  { name: 'VerifyOptions', component: VerifyOptions, options: {headerShown:false} },
  { name: 'PayFromHistory', component: PayFromHistory, options: {headerShown:false} },
  { name: 'AddFundMethod', component: AddFundMethod, options: {headerShown:false} },
  { name: 'AddFundPayment', component: AddFundPayment, options: {headerShown:false} },
  { name: 'NotificationsScreen', component: NotificationsScreen, options: {headerShown:false} },
  { name: 'ProfileScreen', component: ProfileScreen, options: {headerShown:false} },
  { name: 'ProfileInformationScreen', component: ProfileInformationScreen, options: {headerShown:false} },
  { name: 'AllTiersScreen', component: AllTiersScreen, options: {headerShown:false} },
  { name: 'ChatScreen', component: ChatScreen, options: {headerShown:false} },
  { name: 'RequestPaymentScreen', component: RequestPaymentScreen, options: {headerShown:false} },
  { name: 'QRCodeGenerated', component: QRCodeGenerated, options: {headerShown:false} },
  { name: 'UpgradeTierScreen', component: UpgradeTierScreen, options: {headerShown:false} },
  { name: 'EditProileScreen', component: EditProileScreen, options: {headerShown:false} },
  { name: 'SetTransactionPin', component: SetTransactionPin, options: {headerShown:false} },
  { name: 'LinkNin', component: LinkNin, options: {headerShown:false} },
  { name: 'SettingsScreen', component: SettingsScreen, options: {headerShown:false} },
  { name: 'EditLanguageScreen', component: EditLanguageScreen, options: {headerShown:false} },
  { name: 'PaymentPinSettingsScreen', component: PaymentPinSettingsScreen, options: {headerShown:false} },
  { name: 'SignInSettingsScreen', component: SigninSettingsScreen, options: {headerShown:false} },
  { name: 'PrivacyPolicy', component: PrivacyPolicy, options: {headerShown:false} },
  { name: 'PinSetScreen', component: PinSetScreen, options: {headerShown:false} },
  { name: 'VerifyOtpApp', component: VerifyOtp, options: {headerShown:false} },
  { name: 'ContactUsScreen', component: ContactUsScreen, options: {headerShown:false} },
  { name: 'SelectAssociatedAccountScreen', component: SelectAssociatedAccountScreen, options: {headerShown:false} },
];

export default AppScreens;
