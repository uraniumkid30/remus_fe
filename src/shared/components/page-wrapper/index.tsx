import React, {ReactElement} from 'react';
import styles from './styles';
import {Pressable, StatusBar, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {palette} from '@styles/palette.ts';
import {SvgXml} from 'react-native-svg';
import {blackBackArrow} from '@assets/svgs/SvgConstants.ts';
import GeneralHeader from '@shared/components/general-header';
import {useNavigation} from '@react-navigation/native';
import HomeHeader from '@features/home/components/home-header';

export interface IPageWrapper {
  leftContent?: React.JSX.Element | null;
  title?: string;
  subtitle?: string;
  children: ReactElement;
  showBackArrow?: boolean;
  showHeader?: boolean;
}

const PageWrapper = ({
  showBackArrow = true,
  showHeader = false,
  leftContent,
  children,
  title,
  subtitle,
}: IPageWrapper) => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar
        backgroundColor={palette.lightBlueBg}
        barStyle={'dark-content'}
      />
      {/* Gradient U-Shaped Background */}
      <View style={styles.gradientBackground} />

      {/* Your foreground content */}
      <View style={styles.content}>
        {showHeader && (
          <View>
            <HomeHeader />
          </View>
        )}
        <View className={'flex flex-row justify-between py-2 mb-8'}>
          {showBackArrow && (
            <Pressable onPress={() => navigation.goBack()}>
              <SvgXml xml={blackBackArrow} />
            </Pressable>
          )}

          {leftContent && leftContent}
        </View>
        {title && <GeneralHeader title={title} subtitle={subtitle} />}
        <View className={'h-10'} />
        {children}
      </View>
    </SafeAreaView>
  );
};

export default PageWrapper;
