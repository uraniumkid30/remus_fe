import { QRCodeImage } from '@assets/images';
import {
  accountLimitsIcon,
  accountProfile,
  blueArrowRight,
  chevronArrowRight,
  linkNinIcon,
  logoutIcon,
  privacyPolicyIcon,
  profileShareIcon,
  profileTransactionHistoryIcon,
  rateUsIcon,
  settingsIcon,
  statementIcon,
} from '@assets/svgs/SvgConstants.ts';
import { setLogout } from '@features/auth/slices/authSlice';
import { HelpIconSvg } from '@features/home/HomeSvgs.tsx';
import styles from '@features/profile/profile-screen/styles.ts';
import PageWrapper from '@shared/components/page-wrapper';
import ProfileImage from '@shared/components/profile-image';
import ProfileOption from '@shared/components/profile-option';
import Text from '@shared/components/text-component';
import { useAppDispatch } from '@shared/state/store';
import { palette } from '@styles/palette.ts';
import React from 'react';
import { Image, Pressable, ScrollView, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

const ProfileScreen = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const logout = () => {
    dispatch(setLogout());
  };

  return (
    <PageWrapper title={'Profile'}>
      <View className={'flex-1 -mt-10'}>
        <ProfileImage showCamera={false} />
        <Text className={'text-center font-bold'}>Tobi Chinedu</Text>
        <ScrollView className={'p-1'} showsVerticalScrollIndicator={false}>
          <Pressable
            style={styles.shadowStyle}
            className={'flex flex-row mt-4 items-center  p-4 rounded-xl'}
            onPress={() => {
              navigation.navigate('QRCodeGenerated', { screenType: 'profile' });
            }}
          >
            <Image source={QRCodeImage} className={'h-14 w-14 mr-5'} />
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
