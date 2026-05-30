import React from 'react';
import styles from './styles';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '@features/home/home-screen';
import { View, Text, Image, Platform, ScrollView } from 'react-native';
import { HelpIconSvg, HomeIconSvg } from '@features/home/HomeSvgs.tsx';
import {
  ActiveBackgroundImage,
  ContactUsImage1,
  TranssactionImage2,
} from '@assets/images';
import PaymentMethods from '@features/payment/payment-methods';
import PageWrapper from '@shared/components/page-wrapper';
import { chatWithUs, globalRemus, mail, remusAgent } from '@assets/svgs/SvgConstants';
import { SvgXml } from 'react-native-svg';
import SecondaryButton from '@shared/components/secondary-button';

const Tabs = createBottomTabNavigator();

export const TabsStackScreens = () => {
  const HomeTabBar = ({ color, size }: { color: string; size: number }) => {
    return (
      <View style={{ alignItems: 'center' }}>
        <HomeIconSvg color={color} />
        <Text
          numberOfLines={1}
          allowFontScaling={false}
          className={`mt-1 text-sm font-[Lato-700] text-[${color}]`}>
          Home
        </Text>
      </View>
    );
  };

  const ProfileTabBar = ({ color, size }: { color: string; size: number }) => {
    return (
      <View className={'mt'}>
        <HelpIconSvg color={color} />
        <Text className={`mt-1 text-sm font-[Lato-700] text-[${color}]`}>
          Help
        </Text>
      </View>
    );
  };
  const SettingsTabBar = ({ color, size }: { color: string; size: number }) => {
    return (
      <View style={{ position: 'relative' }}>
        <View
          style={{
            position: 'absolute',
            zIndex: 2,
            justifyContent: 'center',
            alignContent: 'center',
            alignItems: 'center',
            left: 1,
            right: 0,
            top: -30,
          }}>
          <Image source={TranssactionImage2} style={{ width: 56, height: 56 }} />
        </View>
        <Image
          source={ActiveBackgroundImage}
          style={{ width: 78, height: 50, top: -21 }}
        />

        {/* <Svg style={{ top: -17, left: 44 }} width={220} height={74} viewBox="0 0 220 84">
                    <Path
                        d="M111.186 32C87.7645 32 100.607 84 59.1857 84C17.7645 84 34.1067 32 7.18571 32C-19.7353 32 35.9897 0 59.1857 0C82.3817 0 134.607 32 111.186 32Z"
                        // fill="#FBFDFF"
                        fill={"transparent"}
                    />
                </Svg> */}
      </View>
    );
  };

  return (
    <Tabs.Navigator
      screenOptions={{
        tabBarStyle: {
          height: 70,
          bottom: 0,
          elevation: 4,
          paddingTop: 20,
          marginBottom: Platform.OS === 'ios' ? 20 : 10,
          marginHorizontal: 20,
          backgroundColor: '#EEF7FD',
          paddingBottom: 0,
          position: 'absolute',
          right: 20,
          left: 20,
          borderRadius: 60,
          alignContent: 'center',
          justifyContent: 'space-evenly',
        },
        tabBarShowLabel: false,
        tabBarActiveTintColor: '#09F',
        tabBarInactiveTintColor: '#999',
      }}
      initialRouteName="Home">
      <Tabs.Screen
        name="Home"
        options={{
          tabBarIcon: HomeTabBar,
          headerShown: false,
          // Default icon slot is only 31px wide and clips the "Home" label;
          // widen it and allow overflow so the full label renders.
          tabBarIconStyle: { width: 70, overflow: 'visible' },
        }}
        component={HomeScreen}
      />
      <Tabs.Screen
        name="Settings"
        component={PaymentMethods}
        options={{ tabBarIcon: SettingsTabBar, headerShown: false }}
      />
      <Tabs.Screen
        name="More"
        component={More}
        options={{ tabBarIcon: ProfileTabBar, headerShown: false }}
      />
    </Tabs.Navigator>
  );
};

const Collections = () => {
  return (
    <View>
      <Text>Collections</Text>
    </View>
  );
};
const contactUsDetails = [
  { id: '1', icon: globalRemus, label: 'remus.ng' },
  { id: '2', icon: mail, label: 'customerservice@remus.ng' },
  { id: '3', icon: remusAgent, label: 'Remus agents near you' },
];

export const More = ({ navigation }) => {
  return (
    <PageWrapper
      title={'Contact Us'}
      showBackArrow={false}
      showHeader={true}
      subtitle="We want to hear from you">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image source={ContactUsImage1} style={styles.imageSize} />
        </View>
        <View className='h-8'></View>
        <View style={styles.secondSection}>
          <Text style={styles.label}>Reach Us on by the following means:</Text>
          <View style={styles.container}>
            {contactUsDetails.map((item, index) => (
              <View key={item?.id} style={styles.row}>
                <View style={styles.secondRow}>
                  <SvgXml xml={item?.icon} />
                  <Text style={styles.label}>{item?.label}</Text>
                </View>
              </View>
            ))}
          </View>
          <SecondaryButton
            text="Chat with Us"
            width='fit'
            textStyles={{ fontWeight: '400' }}
            icon={chatWithUs}
            handlePress={() => navigation.navigate('ChatScreen')}
          />
          <View className='h-40' />
        </View>
      </ScrollView>
    </PageWrapper>
  );
};
