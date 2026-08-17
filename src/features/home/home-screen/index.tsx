import React, {useCallback, useState} from 'react';
import {useFocusEffect} from '@react-navigation/native';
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
import {useAppDispatch, useAppSelector} from '@shared/state/store.ts';
import {beneficiaryService, extractBeneficiaries} from '@services/beneficiaryService';
import {setBeneficiaries} from '@features/home/slices/beneficiarySlice';
import {refreshWallet} from '@features/home/slices/walletSlice';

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
  const dispatch = useAppDispatch();
  const beneficiariesData = useAppSelector(state => state.beneficiaries.results ?? []);
  console.log("Beneficiaries", beneficiariesData);

  const [modalVisible, setModalVisible] = useState(false);
  const handleOpenBottomSheet = () => {
    setModalVisible(true);
  };

  // Refetch on focus so the dashboard reflects changes made elsewhere:
  // the balance after a transfer/withdrawal/top-up/payment, and beneficiaries
  // added in the add-beneficiary flow.
  useFocusEffect(
    useCallback(() => {
      dispatch(refreshWallet());
      beneficiaryService
        .getBeneficiaries()
        .then(res => dispatch(setBeneficiaries(extractBeneficiaries(res.data))))
        .catch(() => {});
    }, [dispatch]),
  );

  return (
    <SafeAreaView className="flex-1 bg-[#FBFDFF]">
      <StatusBar />
      <View className="flex-1 pt-3 bg-[#FBFDFF] px-5">
        <HomeHeader />
        <WalletCard />
        <CompleteAccountSetup />
        <View className="flex-row mb-2 justify-evenly items-center">
          <AddFundCard
            onPress={() => {
              navigation.navigate('SelectAssociatedAccountScreen', {screen: 'addMoney'});
            }}
          />
          {/* <AddFundCard onPress={handleOpenBottomSheet} /> */}
          <WithdrawCard />
          <RequestPayment />
        </View>
        <View className="mt-2 mb-3">
          <View>
            <View className="justify-between items-center flex-row">
              <Text className="font-[Lato] text-base text-[#000915]">
                Beneficiaries
              </Text>
              <Pressable onPress={() => navigation.navigate('AllBeneficiaries')}>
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
            {beneficiariesData.map(b => {
              const displayName = (b.first_name?.trim() || b.last_name?.trim() || b.name?.trim()) || 'Unknown';
              return (
                <View
                  key={b.id}
                  className="py-0 items-center justify-center px-3 mr-2 rounded-3xl bg-[#EEF7FD]"
                >
                  <Pressable>
                    <Text className="font-[Lato-700] font-bold text-xs">
                      {displayName}
                    </Text>
                  </Pressable>
                </View>
              );
            })}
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
