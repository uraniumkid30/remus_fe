import React, {useEffect, useState} from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import BankOption from '../components/associated-account';
import {bank as bankIcon} from '@assets/svgs/SvgConstants';
import PageWrapper from '@shared/components/page-wrapper';
import styles from './styles';
import InputFieldWithLabel from '@shared/components/input-field-with-label';
import PrimaryButton from '@shared/components/primary-button';
import {bankDetailService, IBankDetail} from '@services/bankDetailService';
import {setDepositAccounts} from '@features/home/slices/bankDetailSlice';
import {useAppDispatch, useAppSelector} from '@shared/state/store';

const SelectAssociatedAccountScreen = ({ navigation, route }) => {
  const dispatch = useAppDispatch();
  const screenType = route.params.screen;
  const depositAccounts = useAppSelector(state => state.bankDetails.depositAccounts);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedBank, setSelectedBank] = useState<IBankDetail | null>(null);
  const [amount, setAmount] = useState('');

  useEffect(() => {
    bankDetailService.getDepositAccounts()
      .then(res => {
        const list = (res.data as any)?.data ?? res.data;
        dispatch(setDepositAccounts(Array.isArray(list) ? list : []));
      })
      .catch(() => {});
  }, [dispatch]);

  const handleSelect = (account: IBankDetail) => {
    setSelectedBank(account);
    setModalVisible(true);
  };

  const handleConfirmPayment = () => {
    navigation.navigate('VerifyOptions', { screen: 'money' });
    setModalVisible(false);
  };
  return (
    <>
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
            {depositAccounts.length === 0 && (
              <Text style={{ color: '#999', textAlign: 'center', marginTop: 20 }}>
                No deposit accounts found.
              </Text>
            )}
            {depositAccounts.map(item => (
              <BankOption
                key={item.id}
                icon={bankIcon}
                name={item.bank_name}
                account={`******* ${item.account_number?.slice(-4) ?? '****'}`}
                isSelected={selectedBank?.id === item.id}
                onPress={() => handleSelect(item)}
              />
            ))}
          </ScrollView>
        </View>
      </PageWrapper>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          style={{flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end'}}
          onPress={() => setModalVisible(false)}
        >
          <Pressable onPress={() => {}}>
            <View style={{backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24}}>
              <View style={styles.modalContainer}>
                <View style={styles.header}>
                  <Text style={styles.title}>
                    {screenType === 'addMoney' ? 'Add Money' : 'Withdraw Money'}
                  </Text>
                  <Pressable onPress={() => setModalVisible(false)}>
                    <Text style={styles.closeText}>Close</Text>
                  </Pressable>
                </View>
                <Text style={styles.subtitle}>
                  Fund account from {selectedBank?.bank_name}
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
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
};

export default SelectAssociatedAccountScreen;
