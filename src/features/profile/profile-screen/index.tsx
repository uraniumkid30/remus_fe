import { QRCodeImage } from '@assets/images';
import {
  accountLimitsIcon,
  accountProfile,
  blueArrowRight,
  chevronArrowRight,
  linkNinIcon,
  logoutIcon,
  passKeyIcon,
  privacyPolicyIcon,
  profileShareIcon,
  profileTransactionHistoryIcon,
  rateUsIcon,
  settingsIcon,
  statementIcon,
} from '@assets/svgs/SvgConstants.ts';
import { setLogout } from '@features/auth/slices/authSlice';
import { clearWallet } from '@features/home/slices/walletSlice';
import { clearTransactions } from '@features/home/slices/transactionSlice';
import { clearBankDetails } from '@features/home/slices/bankDetailSlice';
import { clearBeneficiaries } from '@features/home/slices/beneficiarySlice';
import { clearProfile } from '@features/profile/slices/profileSlice';
import { clearTier } from '@features/profile/slices/tierSlice';
import { HelpIconSvg } from '@features/home/HomeSvgs.tsx';
import styles from '@features/profile/profile-screen/styles.ts';
import PageWrapper from '@shared/components/page-wrapper';
import ProfileImage from '@shared/components/profile-image';
import ProfileOption from '@shared/components/profile-option';
import Text from '@shared/components/text-component';
import { useAppDispatch, useAppSelector } from '@shared/state/store';
import { palette } from '@styles/palette.ts';
import { authService } from '@services/authService';
import { setProfile } from '@features/profile/slices/profileSlice';
import { setTier } from '@features/profile/slices/tierSlice';
import React, { useEffect } from 'react';
import { Image, Pressable, ScrollView, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

const ProfileScreen = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const profileData = useAppSelector(state => state.profile.data);

  const displayName = profileData?.first_name && profileData?.last_name
    ? `${profileData.first_name} ${profileData.last_name}`
    : profileData?.first_name ?? '—';

  useEffect(() => {
    authService.getProfile().then(res => {
      const {user, current_tier, next_tier} = res.data;
      dispatch(setProfile({
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        phone_number: user.phone_no,
        qr_image: user.qr?.qr_image,
        profile_picture: user.profile.profile_picture,
        date_of_birth: user.profile.date_of_birth,
        show_dob_public: user.profile.show_dob_public,
        customer_id: user.profile.customer_id,
      }));
      dispatch(setTier({current_tier, next_tier}));
    }).catch(() => {});
  }, [dispatch]);

  const logout = () => {
    dispatch(setLogout());
    dispatch(clearWallet());
    dispatch(clearProfile());
    dispatch(clearTier());
    dispatch(clearTransactions());
    dispatch(clearBankDetails());
    dispatch(clearBeneficiaries());
  };

  return (
    <PageWrapper title={'Profile'}>
      <View className={'flex-1 -mt-10'}>
        <ProfileImage showCamera={false} />
        <Text className={'text-center font-bold'}>{displayName}</Text>
        <ScrollView className={'p-1'} showsVerticalScrollIndicator={false}>
          <Pressable
            style={styles.shadowStyle}
            className={'flex flex-row mt-4 items-center  p-4 rounded-xl'}
            onPress={() => {
              navigation.navigate('QRCodeGenerated', { screenType: 'profile' });
            }}
          >
            <Image
              source={profileData?.qr_image ? {uri: profileData.qr_image} : QRCodeImage}
              className={'h-14 w-14 mr-5'}
            />
            <View>
              <Text className={'mb-2 text-base font-bold text-icon'}>
                My account Information
              </Text>
              <View className={'flex-row items-center gap-x-2'}>
                <SvgXml xml={blueArrowRight} />
                <Text className={'text-accent'}>View</Text>
              </View>
            </View>
          </Pressable>
          <View style={styles.shadowStyle} className={'mt-4 p-4 rounded-xl'}>
            <ProfileOption
              leftIcon={<SvgXml xml={accountProfile} />}
              label={'Profile Information'}
              rightIcon={<SvgXml xml={chevronArrowRight} />}
              onPress={() => navigation.navigate('ProfileInformationScreen')}
            />
            <ProfileOption
              leftIcon={<SvgXml xml={profileTransactionHistoryIcon} />}
              label={'Transaction History'}
              rightIcon={<SvgXml xml={chevronArrowRight} />}
              onPress={() => navigation.navigate('TransactionHistory')}
            />
            <ProfileOption
              leftIcon={<SvgXml xml={accountLimitsIcon} />}
              label={'Upgrade Account Limit'}
              rightIcon={<SvgXml xml={chevronArrowRight} />}
              onPress={() => {navigation.navigate('AllTiersScreen');}}
            />
            {/* <ProfileOption
              leftIcon={<SvgXml xml={cardNumberIcon} />}
              label={'Bank Cards'}
              rightIcon={<SvgXml xml={chevronArrowRight} />}
            /> */}
            <ProfileOption
              leftIcon={<SvgXml xml={statementIcon} />}
              label={'Request Bank Statement'}
              rightIcon={<SvgXml xml={chevronArrowRight} />}
            />
            <ProfileOption
              leftIcon={<SvgXml xml={linkNinIcon} />}
              label={'Link NIN'}
              rightIcon={<SvgXml xml={chevronArrowRight} />}
              onPress={() => {
                navigation.navigate('LinkNin');
              }}
            />
            <ProfileOption
              leftIcon={<SvgXml xml={passKeyIcon} />}
              label={'Set Transaction Pin'}
              rightIcon={<SvgXml xml={chevronArrowRight} />}
              onPress={() => {
                navigation.navigate('SetTransactionPin');
              }}
            />
          </View>
          <View style={styles.shadowStyle} className={'mt-4 p-4 rounded-xl'}>
            <ProfileOption
              leftIcon={<HelpIconSvg color={palette.icon} />}
              label={'Help and Support'}
              onPress={() => navigation.navigate('ContactUsScreen')}
            />
            <ProfileOption
              leftIcon={<SvgXml xml={profileShareIcon} />}
              label={'Share App'}
            />
            <ProfileOption
              leftIcon={<SvgXml xml={rateUsIcon} />}
              label={'Rate Us'}
            />
            <ProfileOption
              leftIcon={<SvgXml xml={privacyPolicyIcon} />}
              label={'Privacy Policy'}
              onPress={() => navigation.navigate('PrivacyPolicy')}
            />
          </View>
          <View style={styles.shadowStyle} className={'mt-4 p-4 rounded-xl'}>
            <ProfileOption
              leftIcon={<SvgXml xml={settingsIcon} />}
              label={'Settings'}
              rightIcon={<SvgXml xml={chevronArrowRight} />}
              onPress={() => navigation.navigate('SettingsScreen')}
            />
            <ProfileOption
              leftIcon={<SvgXml xml={logoutIcon} />}
              label={'Logout'}
              labelStyes={'text-notification'}
              onPress={logout}
            />
          </View>

          <View className={'h-8'} />
        </ScrollView>
      </View>
    </PageWrapper>
  );
};

export default ProfileScreen;
