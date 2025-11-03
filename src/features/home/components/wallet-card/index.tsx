import React, {useState} from 'react';
import {ImageBackground, Pressable, View} from 'react-native';
import Text from '@shared/components/text-component';
import {WalletCardImg} from '@assets/images';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {WalletSvg} from '@features/home/HomeSvgs.tsx';
import {SvgXml} from 'react-native-svg';
import {chevronWhiteArrowForward} from '@assets/svgs/SvgConstants.ts';
import {useNavigation} from '@react-navigation/native';

const WalletCard = () => {
  const [showAmount, setShowAmount] = useState(true);
  const navigation = useNavigation();
  return (
    <View className="mt-5 h-48 rounded-2xl">
      <ImageBackground
        source={WalletCardImg}
        style={{ height: '100%', margin: '0%'}}
        resizeMode="stretch">
        <View className="h-full p-7">
          <View className="flex-row justify-between items-center mb-3">
            <View className="flex-row justify-between items-center">
              <Text className=" text-white tracking-[1.6px] text-base font-[Lato]">
                Balance
              </Text>
              <Pressable
                onPress={() => setShowAmount(prev => !prev)}
                className="ml-1">
                {/*<Ionicons*/}
                {/*  name={showAmount ? 'ios-eye-outline' : 'ios-eye-off-outline'}*/}
                {/*  size={18}*/}
                {/*  color="white"*/}
                {/*/>*/}
              </Pressable>
            </View>
            <View className="items-center flex-row ">
              <Text className="mr-3 text-white text-sm font-[Lato]">
                Wallet
              </Text>
              <WalletSvg />
            </View>
          </View>
          <View className="flex-row items-center mb-7">
            <>
              {showAmount ? (
                <Text className=" font-[Lato-900] tracking-[2.4px] text-white">
                  N<Text className="ml-4 text-white text-2xl">23,000</Text>.75
                </Text>
              ) : (
                <View className="flex-row mt-2 items-center">
                  {/*<Ionicons name="star" size={18} color="white" />*/}
                  {/*<Ionicons name="star" size={18} color="white" />*/}
                  {/*<Ionicons name="star" size={18} color="white" />*/}
                  {/*<Ionicons name="star" size={18} color="white" />*/}
                  {/*<Ionicons name="star" size={18} color="white" />*/}
                </View>
              )}
            </>
          </View>
          <Pressable onPress={() => navigation.navigate('TransactionHistory')} className="justify-end mt-auto pb-3 items-center flex-row">
            <Text className="font-[Lato] text-white text-base mr-3">
              Transaction history
            </Text>
            <View className="w-6  h-6 rounded-full bg-white justify-center items-center">
              <SvgXml xml={chevronWhiteArrowForward} />
            </View>
          </Pressable>
        </View>
      </ImageBackground>
    </View>
  );
};

export default WalletCard;
