import React, { useState } from 'react';
import styles from './styles';
import {
  FlatList,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { AddIconSvg } from '@features/home/HomeSvgs.tsx';
import AddFundCard from '@features/home/components/addfund-card';
import WithdrawCard from '@features/home/components/withdraw-card';
import WalletCard from '@features/home/components/wallet-card';
import HomeHeader from '@features/home/components/home-header';
import TransactionHistoryComponent from '@features/home/components/transaction-history-component';
import CompleteAccountSetup from '@shared/components/complete-account-setup';
import BottomSheet from '@shared/components/bottom-sheet';
import { SvgXml } from 'react-native-svg';
import { bank } from '@assets/svgs/SvgConstants';
import RequestPayment from '../components/request-payment';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

const beneficiaries = [
  'Mary',
  'Deola',
  'John',
  'Nifemi',
  'Aluko',
  'Damola',
  'Mary',
  'Deola',
  'John',
  'Nifemi',
  'Aluko',
  'Aniyi',
  'Mary',
  'Deola',
  'John',
  'Nifemi',
  'Aderonmu',
  'Aniyi',
];

const fundOptions = [
  {
    id: '1',
    label: 'Bank transfer',
    icon: <SvgXml xml={bank} />,
    screen: 'AddFundMethod',
  },
  {
    id: '2',
    label: 'Fund with card',
    icon: <SvgXml xml={bank} />,
    screen: 'CardScreen',
  },
  {
    id: '3',
    label: 'Request fund',
    icon: <SvgXml xml={bank} />,
    screen: 'AddFundMethod',
  },
];

const HomeScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const [modalVisible, setModalVisible] = useState(false);
  const handleOpenBottomSheet = () => {
    setModalVisible(true);
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FBFDFF]">
      <StatusBar />
      <View className="flex-1 pt-3 bg-[#FBFDFF] px-5">
        <HomeHeader />
        <WalletCard />
        <CompleteAccountSetup />
        <View className="flex-row mb-5 justify-evenly items-center">
          <AddFundCard
            onPress={() => {
              navigation.navigate('SelectAssociatedAccountScreen', {screen: 'addMoney'});
            }}
          />
          {/* <AddFundCard onPress={handleOpenBottomSheet} /> */}
          <WithdrawCard />
          <RequestPayment />
        </View>
        <View className="my-3">
          <View>
            <View className="justify-between items-center flex-row">
              <Text className="font-[Lato] text-base text-[#000915]">
                Beneficiaries
              </Text>
              <Pressable>
                <Text className="text-[#09f] text-base font-[Lato]">
                  See all
                </Text>
              </Pressable>
            </View>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mt-2 z-30"
          >
            <Pressable
              onPress={() => navigation.navigate('AddBeneficiary')}
              className="py-2 px-3 mr-2 flex-row items-center justify-center rounded-full bg-[#EEF7FD]"
            >
              <AddIconSvg color="#0099FF" />
              <Text className="font-[Lato-700] text-[#0099FF] text-xs">
                Add
              </Text>
            </Pressable>
            {beneficiaries.map((val, index) => (
              <View
                key={val + index}
                className="py-0 items-center justify-center px-3 mr-2 rounded-3xl bg-[#EEF7FD]"
              >
                <Pressable>
                  <Text className="font-[Lato-700] font-bold text-xs">
                    {val}
                  </Text>
                </Pressable>
              </View>
            ))}
          </ScrollView>
        </View>
        <TransactionHistoryComponent source={'home'} />
      </View>
      <BottomSheet
        show={modalVisible}
        dropPress={() => setModalVisible(false)}
        status="success"
        content={
          <>
            <View style={styles.modalContainer}>
              <View style={styles.header}>
                <Text style={styles.title}>Add Fund</Text>
                <Pressable
                  onPress={() => {
                    setModalVisible(false);
                  }}
                >
                  <Text style={styles.closeText}>Close</Text>
                </Pressable>
              </View>
              <Text style={styles.subtitle}>
                Select a method to fund your wallet
              </Text>
              <View className={'h-5'} />
              <FlatList
                data={fundOptions}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                  <Pressable
                    style={styles.option}
                    onPress={() => {
                      setModalVisible(false);
                      if (item.screen === 'CardScreen') {
                        navigation.navigate(item.screen, {
                          title: 'Fund With Cards',
                          subtitle: 'Select a card to fund account',
                          context: 'fundWithCard',
                        });
                      } else {
                        navigation.navigate(item.screen, {
                          type:
                            item.id === '1' ? 'bank_transfer' : 'request_fund',
                        });
                      }
                    }}
                  >
                    {item.icon}
                    <Text style={styles.optionText}>{item.label}</Text>
                  </Pressable>
                )}
              />
            </View>
          </>
        }
      />
    </SafeAreaView>
  );
};

export default HomeScreen;
