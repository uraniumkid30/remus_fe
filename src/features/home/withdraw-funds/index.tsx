import AccountInfoCard from '@shared/components/account-info-card';
import InputFieldWithLabel from '@shared/components/input-field-with-label';
import PageWrapper from '@shared/components/page-wrapper';
import PrimaryButton from '@shared/components/primary-button';
import TransactionDetailsCard from '@shared/components/transaction-detais-card';
import StatusBottomSheet from '@shared/components/status-bottom-sheet';
import React, {useEffect, useState} from 'react';
import {Text, View} from 'react-native';
import styles from './styles';
import {useAppDispatch, useAppSelector} from '@shared/state/store.ts';
import {bankDetailService} from '@services/bankDetailService';
import {setActiveWithdrawal} from '@features/home/slices/bankDetailSlice';

const WithrawFunds = ({navigation}) => {
  const dispatch = useAppDispatch();
  const activeAccount = useAppSelector(state => state.bankDetails.activeWithdrawal);

  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorVisible, setErrorVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    bankDetailService.getActiveWithdrawalAccount()
      .then(res => dispatch(setActiveWithdrawal(res.data)))
      .catch(() => {});
  }, [dispatch]);

  const handleWithdraw = async () => {
    if (!amount) {
      setErrorMessage('Please enter an amount');
      setErrorVisible(true);
      return;
    }
    if (!activeAccount) {
      setErrorMessage('No withdrawal account set. Please add one first.');
      setErrorVisible(true);
      return;
    }
    try {
      setIsLoading(true);
      await bankDetailService.directWithdrawal(activeAccount.id, amount);
      navigation.navigate('PendingWithdrawalScreen', {amount});
    } catch (error: any) {
      setErrorMessage(error.message);
      setErrorVisible(true);
    } finally {
      setIsLoading(false);
    }
  };

  const accountDisplayData = activeAccount
    ? [
        activeAccount.bank_name,
        `******${activeAccount.account_number?.slice(-4) ?? '****'}`,
        activeAccount.account_name ?? activeAccount.owner_name,
      ]
    : ['No account linked', '', 'Add a withdrawal account'];

  return (
    <>
      <PageWrapper
        title={'Withdraw Fund'}
        subtitle="Withdraw fund directly into your bank account">
        <View>
          <View style={styles.container}>
            <AccountInfoCard data={accountDisplayData} />
            <InputFieldWithLabel
              keyboardType={'numeric'}
              value={amount}
              placeholder={'0000'}
              onChangeText={setAmount}
              label={'Amount to withdraw'}
              currency="₦"
            />
            <TransactionDetailsCard data={['', 'Unpaid', 'N 50']} />
            <View style={styles.button}>
              <PrimaryButton
                gradient={true}
                handlePress={handleWithdraw}
                text={isLoading ? 'Processing...' : 'Confirm withdrawal'}
              />
            </View>
          </View>

          <View style={styles.bottomText}>
            <Text style={styles.text}>Want to change withdrawal account?</Text>
            <Text style={styles.text}>
              Email Us at info@remus.com
              <Text style={styles.contactUsText}> or Contact Us</Text>
            </Text>
          </View>
        </View>
      </PageWrapper>

      <StatusBottomSheet
        modalVisible={errorVisible}
        setModalVisible={setErrorVisible}
        status="failed"
        statusMessage="Withdrawal Failed"
        statusDescription={errorMessage}
        setAction={() => setErrorVisible(false)}
      />
    </>
  );
};

export default WithrawFunds;
