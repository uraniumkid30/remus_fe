import React, {useEffect, useState} from 'react';
import styles from './styles';
import {Image, Pressable, ScrollView, View} from 'react-native';
import ProfileImage from '@shared/components/profile-image';
import Text from '@shared/components/text-component';
import {SvgXml} from 'react-native-svg';
import {
  accountProfile,
  blueChevronArrowDown,
  bvnIcon,
  dateofBirth,
  gender,
  locatioIcon,
  profileEditIcon,
  unSeenIcon,
} from '@assets/svgs/SvgConstants.ts';
import ProfileOption from '@shared/components/profile-option';
import PageWrapper from '@shared/components/page-wrapper';
import {PhoneIcon} from '@assets/images';
import SecondaryButton from '@shared/components/secondary-button';
import PrimaryButton from '@shared/components/primary-button';
import AccountLimitCarousel from '@features/auth/components/account-limit-tier-card';
import {useAppDispatch, useAppSelector} from '@shared/state/store.ts';
import {authService} from '@services/authService';
import {setProfile} from '@features/profile/slices/profileSlice';
import {setTier} from '@features/profile/slices/tierSlice';

const ProfileInformationScreen = ({navigation}) => {
  const dispatch = useAppDispatch();
  const profileData = useAppSelector(state => state.profile.data);
  const tierData = useAppSelector(state => state.tier.current);
  const authData = useAppSelector(state => state.auth);

  const [showMore, setShowMore] = useState<boolean>(false);

  const fullName = profileData?.first_name && profileData?.last_name
    ? `${profileData.first_name} ${profileData.last_name}`
    : authData.username || '—';
  const phoneNumber = profileData?.phone_number || authData.username || '—';
  const dob = profileData?.date_of_birth
    ? new Date(profileData.date_of_birth).toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric'})
    : '—';
  const tierLevel = tierData?.level ?? 1;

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

  return (
    <PageWrapper title={'Profile'}>
      <View className={'flex-1 -mt-10'}>
        <ProfileImage showCamera={false} />
        <View className={'flex flex-row items-center justify-between'}>
          <Text>Profile Information</Text>
          <Pressable className={'flex-row items-center '} onPress={() => navigation.navigate('EditProileScreen')}>
            <SvgXml xml={profileEditIcon} />
            <Text className={'text-accent ml-2'}>Edit</Text>
          </Pressable>
        </View>
        <ScrollView className={'p-1'} showsVerticalScrollIndicator={false}>
          <View style={styles.shadowStyle} className={'mt-1 p-4 rounded-xl'}>
            <ProfileOption
              leftIcon={<SvgXml xml={accountProfile} />}
              label={fullName}
            />
            <ProfileOption
              leftIcon={<Image source={PhoneIcon} height={24} width={24} />}
              label={phoneNumber}
            />
            <ProfileOption
              leftIcon={<SvgXml xml={bvnIcon} />}
              label={'**** **** ***'}
              sideIcon={
                <Pressable>
                  <SvgXml xml={unSeenIcon} />
                </Pressable>
              }
            />
            {showMore && (
              <>
                <ProfileOption
                  leftIcon={<SvgXml xml={dateofBirth} />}
                  label={dob}
                />
                <ProfileOption
                  leftIcon={<SvgXml xml={gender} />}
                  label={'—'}
                />
              </>
            )}
            <Pressable
              onPress={() => setShowMore(prev => !prev)}
              className={'mt-2 flex-row items-center'}
            >
              <Text className={'text-accent mr-2'}>{`See ${showMore ? 'less' : 'all'} Information`}</Text>
              <SvgXml xml={blueChevronArrowDown} />
            </Pressable>
          </View>
          <View className={'h-6'} />
          <AccountLimitCarousel />
        </ScrollView>

        <View className={'h-12'} />

        {tierLevel >= 3 ? (
          <SecondaryButton
            shouldHaveFlex={false}
            text={'Fully upgraded account'}
            handlePress={() => {}}
          />
        ) : (
          <PrimaryButton
            gradient={true}
            text={`Upgrade to Tier ${tierLevel + 1}`}
            handlePress={() => navigation.navigate('UpgradeTierScreen')}
          />
        )}
        <View className={'h-8'} />
      </View>
    </PageWrapper>
  );
};

export default ProfileInformationScreen;
