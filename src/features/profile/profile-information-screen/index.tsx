import React, { useState } from 'react';
import styles from './styles';
import { Image, Pressable, ScrollView, View } from 'react-native';
import ProfileImage from '@shared/components/profile-image';
import Text from '@shared/components/text-component';
import { SvgXml } from 'react-native-svg';
import {
  accountProfile,
  blueChevronArrowDown,
  bvnIcon,
  dateofBirth,
  gender,
  hideIcon,
  locatioIcon,
  profileEditIcon,
  unSeenIcon,
} from '@assets/svgs/SvgConstants.ts';
import ProfileOption from '@shared/components/profile-option';
import PageWrapper from '@shared/components/page-wrapper';
import { PhoneIcon } from '@assets/images';
import SecondaryButton from '@shared/components/secondary-button';
import PrimaryButton from '@shared/components/primary-button';
import AccountLimitCarousel from '@features/auth/components/account-limit-tier-card';

const ProfileInformationScreen = ({navigation}) => {
  const profileInfo = {
    firstName: 'Tobi',
    lastName: 'Chinedu',
    address: 'Ogudu, Ojota, Lagos',
    phoneNumber: '07023456789',
    tier: 1,
    birthdate: 'March 2, 1985',
    gender: 'Female',
    bvnMasked: '*******3443',
    bvn: '89067583443',
  };

  const [showMore, setShowMore] = useState<boolean>(false);
  const [showBvn, setShowBvn] = useState(false);


  return (
    <PageWrapper title={'Profile'}>
      <View className={'flex-1 -mt-10'}>
        <ProfileImage showCamera={false} />
        <View className={'flex flex-row items-center justify-between'}>
          <Text>Profile Information</Text>
          <Pressable className={'flex-row items-center '} onPress={()=>{navigation.navigate('EditProileScreen')}}>
            <SvgXml xml={profileEditIcon} />
            <Text className={'text-accent ml-2'}>Edit</Text>
          </Pressable>
        </View>
        <ScrollView className={'p-1'} showsVerticalScrollIndicator={false}>
          <View style={styles.shadowStyle} className={'mt-1 p-4 rounded-xl'}>
            <ProfileOption
              leftIcon={<SvgXml xml={accountProfile} />}
              label={profileInfo.firstName + ' ' + profileInfo.lastName}
            />
            <ProfileOption
              leftIcon={<Image source={PhoneIcon} height={24} width={24} />}
              label={profileInfo.phoneNumber}
            />
            <ProfileOption
              leftIcon={<SvgXml xml={bvnIcon} />}
              label={showBvn ? profileInfo.bvn : profileInfo.bvnMasked}
              sideIcon={
                <Pressable onPress={() => setShowBvn(prev => !prev)}>
                  <SvgXml xml={showBvn ? unSeenIcon : unSeenIcon} />
                </Pressable>
              }
            />
            <ProfileOption
              leftIcon={<SvgXml xml={locatioIcon} />}
              label={profileInfo.address}
            />
            {showMore && (
              <>
                <ProfileOption
                  leftIcon={<SvgXml xml={dateofBirth} />}
                  label={profileInfo.birthdate}
                />
                <ProfileOption
                  leftIcon={<SvgXml xml={gender} />}
                  label={profileInfo.gender}
                />
              </>
            )}
            <Pressable
              onPress={() => {
                setShowMore(showMore => !showMore);
              }}
              className={'mt-2 flex-row items-center'}
            >
              <Text className={'text-accent mr-2'}>{`See ${
                showMore ? 'less' : 'all'
              } Information`}</Text>
              <SvgXml xml={blueChevronArrowDown} />
            </Pressable>
          </View>
          <View className={'h-6'} />
          <AccountLimitCarousel />
        </ScrollView>

        <View className={'h-12'} />

        {profileInfo.tier === 3 ? (
          <SecondaryButton
            shouldHaveFlex={false}
            text={'Fully upgraded account'}
            handlePress={() => {}}
          />
        ) : (
          <PrimaryButton
            gradient={true}
            text={`Upgrade to Tier ${profileInfo.tier + 1}`}
            handlePress={() => {navigation.navigate('UpgradeTierScreen')}}
          />
        )}
        <View className={'h-8'} />
      </View>
    </PageWrapper>
  );
};

export default ProfileInformationScreen;
