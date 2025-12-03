import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import BankOption from '../components/associated-account';
import BottomSheet from '@shared/components/bottom-sheet';
import {
  accessIcon,
  fcmbIcon,
  gtcoIcon,
  stanbicIcon,
  ubaIcon,
} from '@assets/svgs/SvgConstants';
import PageWrapper from '@shared/components/page-wrapper';
import styles from './styles';
import InputFieldWithLabel from '@shared/components/input-field-with-label';
import PrimaryButton from '@shared/components/primary-button';

const SelectAssociatedAccountScreen = ({ navigation, route }) => {
  const screenType = route.params.screen;
  const banks = [
    {
      id: 1,
      name: 'First City Monument Bank',
      last4: '8209',
      icon: fcmbIcon,
    },
    {
      id: 2,
      name: 'Access Bank',
      last4: '8209',
      icon: accessIcon,
    },
    {
      id: 3,
      name: 'United Bank for Africa',
      last4: '8209',
      icon: ubaIcon,
    },
    {
      id: 4,
      name: 'Guaranty Trust Bank',
      last4: '8209',
      icon: gtcoIcon,
    },
    {
      id: 5,
      name: 'Stanbic IBTC Bank',
      last4: '8209',
      icon: stanbicIcon,
    },
  ];
  const [modalVisible, setModalVisible] = useState(false);

  const [selectedBank, setSelectedBank] = useState(null);
  const [amount, setAmount] = useState('');

  const handleSelect = bank => {
    setSelectedBank(bank);
    setModalVisible(true);
  };

  const handleConfirmPayment = () => {
    navigation.navigate('VerifyOptions'), { screen: 'money' };
    setModalVisible(false);
  };
  return (
    <PageWrapper
      title={screenType === 'addMoney' ? 'Add Money' : 'Withdraw Money'}
      subtitle={
        screenType === 'addMoney'
          ? 'Fund your Remus wallet directly from any of the bank accounts associated with your BVN.'
          : 'Withdraw funds from your Remus wallet directly into any of the bank accounts associated with your BVN.'
      }
    >
      <View style={{ flex: 1 }}>
        <Text style={{ fontWeight: '600', fontSize: 14, marginBottom: 15 }}>
          SELECT ASSOCIATED ACCOUNT
        </Text>

        <ScrollView>
          {banks.map(item => (
            <BankOption
              key={item.id}
              icon={item.icon}
              name={item.name}
              account={`******* ${item.last4}`}
              isSelected={selectedBank?.id === item.id}
              onPress={() => handleSelect(item)}
            />
          ))}
        </ScrollView>

        <BottomSheet
          show={modalVisible}
          dropPress={() => setModalVisible(false)}
          status="success"
          content={
            <>
              <View style={styles.modalContainer}>
                <View style={styles.header}>
                  <Text style={styles.title}>
                    {screenType === 'addMoney' ? 'Add Money' : 'Withdraw Money'}
                  </Text>
                  <Pressable
                    onPress={() => {
                      setModalVisible(false);
                    }}
                  >
                    <Text style={styles.closeText}>Close</Text>
                  </Pressable>
                </View>
                <Text style={styles.subtitle}>
                  Fund account from {selectedBank?.name}
                </Text>
                <View className={'h-10'} />

                <InputFieldWithLabel
                  keyboardType="numeric"
                  value={amount}
                  placeholder="0000"
                  onChangeText={setAmount}
                  label="Amount to send"
                  currency="₦"
                />
                <View className={'h-5'} />

                <PrimaryButton
                  gradient
                  text={'Confirm payment'}
                  handlePress={handleConfirmPayment}
                />
              </View>
            </>
          }
        />
      </View>
    </PageWrapper>
  );
};

export default SelectAssociatedAccountScreen;
