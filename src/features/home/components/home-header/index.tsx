import React from 'react';
import {Image, Pressable, StatusBar, View} from 'react-native';
import {HeaderLogoSvg, NotificationSvg} from '@features/home/HomeSvgs.tsx';
import {ProfileImage} from '@assets/images';
import {palette} from '@styles/palette.ts';
import {SvgXml} from 'react-native-svg';
import {useAppDispatch} from '@shared/state/store.ts';
import {setLogout} from '@features/auth/slices/authSlice.ts';
import {useNavigation} from '@react-navigation/native';

const HomeHeader = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation();
  const logout = () => {
    dispatch(setLogout());
  };

  //   Alert.alert('', 'Are you sure you want to logout?', [
  //     {
  //       text: 'Yes',
  //       onPress: logout,
  //     },
  //     {
  //       text: 'No',
  //       onPress: () => {},
  //       style: 'cancel',
  //     },
  //   ])
  // }
  return (
    <View className="flex-row justify-between items-center">
      <StatusBar backgroundColor={palette.white} barStyle={'dark-content'} />
      <Pressable onPress={() => navigation.navigate('ProfileScreen')}>
        <Image source={ProfileImage} />
      </Pressable>
      <SvgXml xml={HeaderLogoSvg} />
      <Pressable
        onPress={() => navigation.navigate('NotificationsScreen')}
        className="relative">
        <NotificationSvg />
        <View className="bg-[#FF005C] absolute top-0 right-1 w-2 h-2 rounded-full" />
      </Pressable>
    </View>
  );
};

export default HomeHeader;
