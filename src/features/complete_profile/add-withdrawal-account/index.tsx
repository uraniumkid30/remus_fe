import { accountNameThick } from '@assets/svgs/SvgConstants';
import NameInput from '@shared/components/name-input';
import PageWrapper from '@shared/components/page-wrapper';
import PhoneInput from '@shared/components/phone-input';
import PrimaryButton from '@shared/components/primary-button';
import React, {useState} from 'react';
import styles from './styles';
import { Text } from 'react-native';
import {View} from 'react-native';
import { SvgXml } from 'react-native-svg';

const AddWithdrawalAccount = ({route}) => {
  const type = route?.params?.type;
  const [bank, setBank] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const values = {
    bank: bank,
    account_number: accountNumber,
  };

  const reset = () => {
    setBank('');
    setAccountNumber('');
  };
  return (
    <PageWrapper
      title={type ? 'Add bank account' : 'Add a withdrawal account' }
      subtitle={'Enter bank details below'}>
      <View>
        <NameInput
          onChangeText={setBank}
          value={bank}
          placeholder="Bank"
          type={'bank'}
        />
        <PhoneInput
          onChangeText={setAccountNumber}
          value={accountNumber}
          placeholder="Account number"
          type={'account'}
        />
        <View style={styles.accountName}>
          <SvgXml xml={accountNameThick} />
          <Text style={styles.name}>Tobi Chinedu</Text>
        </View>
        <PrimaryButton
          gradient={true}
          handlePress={() => {}}
          text="Add Account"
        />
      </View>
    </PageWrapper>
  );
};

export default AddWithdrawalAccount;
