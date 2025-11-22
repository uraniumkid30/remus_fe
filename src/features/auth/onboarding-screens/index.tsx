import React, { useEffect, useState } from 'react';
import styles from './styles';
import { Image, Pressable, StatusBar, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Button from '@shared/components/button';
import { SvgXml } from 'react-native-svg';
import { chevronWhiteArrowBack } from '@assets/svgs/SvgConstants.ts';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch } from '@shared/state/store.ts';
import { setHasDoneOnboarding } from '@features/auth/slices/appState.ts';
import {
  LineWaves,
  OnboardingImage1,
  OnboardingImage2,
  OnboardingImage3,
} from '@assets/images';
import SecondaryButton from '@shared/components/secondary-button';
import PrimaryButton from '@shared/components/primary-button';

const ScreenMenu = {
  one: {
    text: 'Point. Scan. Pay.',
    subText: 'it’s the easiest way to pay and get paid. Even offline.',
    image: OnboardingImage1,
  },
  two: {
    text: 'Leverage Our Safe & Secure Technology. Be Protected',
    image: OnboardingImage2,
  },
  three: {
    text: 'Enjoy Lower Rates On Your Transactions',
    image: OnboardingImage3,
  },
};

const ProgressBar = ({ step }: { step: number }) => {
  return (
    <View className="w-fit h-fit mx-auto mb-8 flex-row">
      <View
        className={`h-2 mr-2 ${step !== 1 ? 'w-2' : 'w-10'} rounded-full ${
          step === 1 ? 'bg-black' : 'bg-[#999999]'
        }`}
      />
      <View
        className={`h-2 mr-2 ${step !== 2 ? 'w-2' : 'w-10'} rounded-full ${
          step === 2 ? 'bg-black' : 'bg-[#999999]'
        }`}
      />
      <View
        className={`h-2 ${step !== 3 ? 'w-2' : 'w-10'} rounded-full ${
          step === 3 ? 'bg-black' : 'bg-[#999999]'
        }`}
      />
    </View>
  );
};

interface ISingleScreen {
  step: number;
  menu: { text: string; subText?: string; image: any };
  setStep: React.Dispatch<React.SetStateAction<number>>;
}

const SingleScreen = ({ step, menu, setStep }: ISingleScreen) => {
  const navigation = useNavigation();
  const handlePress = () => {
    if (step === 3) {
      navigation.navigate('SignupScreen');
    } else {
      setStep(prev => prev + 1);
    }
  };
  return (
    <>
      <View className="-z-10 absolute bg w-full h-4/5 top-0">
        <Text className="z-30 absolute text-base text-black font-bold underline top-8 right-9">
          Skip
        </Text>
        <View className="mb-5" />

        <Image source={menu.image} className="w-full h-4/5 top-12 " />
        {/* <View style={styles.overlay} /> */}
      </View>
      <View
        // colors={['#0099ff00', '#FFFFFF']}
        className="flex-1 justify-center"
      >
        <Pressable
          className="cursor-pointer"
          onPress={() => {
            navigation.navigate('Test');
          }}
        ></Pressable>
        {/* <Image source={LineWaves} className="w-full h-1/4 mt-auto" /> */}
        <View className="z-20 absolute w-full px-5 pt-5 bottom-20 bg-[#FFFFFF]">
          <Text className="font-[Lato-700]  w-5/6 mx-auto text-xl font-bold text-center text-black">
            {menu.text}
          </Text>
          {menu.subText && (
            <Text className="font-[Lato-500] w-5/6 mx-auto text-lg text-center text-black">
              {menu.subText}
            </Text>
          )}
          <View className="mb-8" />
          <ProgressBar step={step} />

          <View className="w-full">
            {step === 3 ? (
              <View className="flex-row justify-between space-x-4">
                <View className="flex-1">
                  <PrimaryButton
                    handlePress={() => navigation.navigate('SignupScreen')}
                    text="Sign Up"
                    gradient={true}
                  />
                </View>
                <View className="flex-1">
                  <SecondaryButton
                    handlePress={() => navigation.navigate('SignInOptions')}
                    text="Sign In"
                  />
                </View>
              </View>
            ) : (
              <PrimaryButton
                handlePress={handlePress}
                text="Next"
                gradient={true}
              />
            )}
          </View>

          {/* <View className="w-full">
            <PrimaryButton
              handlePress={handlePress}
              text={step === 3 ? 'Sign Up' : 'Next'}
              gradient={true}
            />
          </View> */}
        </View>
      </View>
    </>
  );
};

const OnboardingScreens = () => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(setHasDoneOnboarding(true));
  }, []);

  const [step, setStep] = useState(1);
  return (
    <View style={styles.container}>
      {step === 1 && (
        <SingleScreen step={step} menu={ScreenMenu.one} setStep={setStep} />
      )}
      {step === 2 && (
        <SingleScreen step={step} menu={ScreenMenu.two} setStep={setStep} />
      )}
      {step === 3 && (
        <SingleScreen step={step} menu={ScreenMenu.three} setStep={setStep} />
      )}
      <StatusBar />
    </View>
  );
};

export default OnboardingScreens;
