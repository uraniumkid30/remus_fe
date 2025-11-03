import AccountInfoCard from '@shared/components/account-info-card';
import InputFieldWithLabel from '@shared/components/input-field-with-label';
import PageWrapper from '@shared/components/page-wrapper';
import PrimaryButton from '@shared/components/primary-button';
import TransactionDetailsCard from '@shared/components/transaction-detais-card';
import React, {useState} from 'react';
import {Text, View} from 'react-native';
import styles from './styles';

const WithrawFunds = ({navigation}) => {
  const [amount, setAmount] = useState('');
  return (
    <PageWrapper
      title={'Withdraw Fund'}
      subtitle="Withdraw fund directly into your bank account">
      <View>
        <View style = {styles.container}>
        <AccountInfoCard data={['UBA Bank', '******3475', 'Tobi Chinedu']} />
        <InputFieldWithLabel
          keyboardType={'numeric'}
          value={amount}
          placeholder={'0000'}
          onChangeText={setAmount}
          label={'Amount to withdraw'}
          currency="₦"
        />
        <TransactionDetailsCard data={['Rem308427', 'Unpaid', 'N 50']} />
        <View style={styles.button}>
          <PrimaryButton
            gradient={true}
            handlePress={() => {navigation.navigate('PendingWithdrawalScreen')}}
            text="Confirm withdrawal"
          />
        </View>
        </View>

        <View style = {styles.bottomText}>
          <Text style ={styles.text}>Want to change withdrawal account?</Text>
          <Text style ={styles.text}> 
            Email Us at info@remus.com 
            <Text style = {styles.contactUsText}> or Contact Us</Text>
          </Text>
        </View>
      </View>
    </PageWrapper>
  );
};

export default WithrawFunds;
