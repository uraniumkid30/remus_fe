import PageWrapper from '@shared/components/page-wrapper';
import PhoneInput from '@shared/components/phone-input';
import PrimaryButton from '@shared/components/primary-button';
import StatusBottomSheet from '@shared/components/status-bottom-sheet';
import Dropdown from '@shared/components/dropdown';
import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
import {bankDetailService, IBankListItem} from '@services/bankDetailService';
import {setAllBankDetails, setActiveWithdrawal} from '@features/home/slices/bankDetailSlice';
import {useAppDispatch} from '@shared/state/store';

const AddWithdrawalAccount = ({navigation, route}) => {
  const dispatch = useAppDispatch();
  const type = route?.params?.type;

  // Purpose can be passed explicitly; otherwise infer it: the beneficiary flow
  // adds deposit accounts, every other entry point adds withdrawal accounts.
  const purpose: 'deposit' | 'withdrawal' =
    route?.params?.purpose ??
    (type === 'beneficiary' ? 'deposit' : 'withdrawal');
  const [banks, setBanks] = useState<IBankListItem[]>([]);
  const [selectedBank, setSelectedBank] = useState<{label: string; value: string}>({label: 'Select a bank', value: ''});
  const [accountNumber, setAccountNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);
  const [errorVisible, setErrorVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    bankDetailService.listBanks()
      .then(res => {
        setBanks(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => {});
  }, []);

  const bankOptions = banks.map(b => ({label: b.name, value: b.slug}));

  const refreshBankDetails = async () => {
    const [allRes, activeRes] = await Promise.allSettled([
      bankDetailService.getBankDetails(),
      bankDetailService.getActiveWithdrawalAccount(),
    ]);
    if (allRes.status === 'fulfilled') {
      dispatch(setAllBankDetails(allRes.value.data));
    }
    if (activeRes.status === 'fulfilled') {
      dispatch(setActiveWithdrawal(activeRes.value.data));
    }
  };

  const handleAddAccount = async () => {
    if (!selectedBank.value || !accountNumber) {
      setErrorMessage('Please fill in all fields.');
      setErrorVisible(true);
      return;
    }
    const selectedBankData = banks.find(b => b.slug === selectedBank.value);
    if (!selectedBankData) {
      setErrorMessage('Could not resolve bank details. Please try again.');
      setErrorVisible(true);
      return;
    }
    try {
      setIsLoading(true);
      await bankDetailService.addBankDetail({
        bank_name: selectedBankData.name,
        bank_code: selectedBankData.code,
        account_number: accountNumber,
        payment_provider: 'paystack',
        account_type: 'normal',
        currency: 'NGN',
        purpose,
      });
      setSuccessVisible(true);
    } catch (error: any) {
      setErrorMessage(error.message ?? 'Failed to add account.');
      setErrorVisible(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <PageWrapper
        title={type ? 'Add bank account' : 'Add a withdrawal account'}
        subtitle={'Enter bank details below'}>
        <View>
          <Dropdown
            options={bankOptions.length > 0 ? bankOptions : [{label: 'Loading banks...', value: ''}]}
            selectedOption={selectedBank}
            onOptionSelect={setSelectedBank}
          />
          <View style={{height: 16}} />
          <PhoneInput
            onChangeText={setAccountNumber}
            value={accountNumber}
            placeholder="Account number"
            type={'account'}
          />
          <PrimaryButton
            gradient={true}
            handlePress={handleAddAccount}
            text={isLoading ? 'Adding...' : 'Add Account'}
          />
        </View>
      </PageWrapper>

      <StatusBottomSheet
        modalVisible={successVisible}
        setModalVisible={setSuccessVisible}
        status="success"
        statusMessage="Account Added"
        statusDescription="Your bank account has been added successfully."
        setAction={() => setSuccessVisible(false)}
        afterHide={() => {
          refreshBankDetails().finally(() => navigation.goBack());
        }}
      />

      <StatusBottomSheet
        modalVisible={errorVisible}
        setModalVisible={setErrorVisible}
        status="failed"
        statusMessage="Failed to Add Account"
        statusDescription={errorMessage}
        setAction={() => setErrorVisible(false)}
      />
    </>
  );
};

export default AddWithdrawalAccount;
