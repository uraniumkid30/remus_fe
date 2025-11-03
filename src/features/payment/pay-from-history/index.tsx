import React, {useState} from 'react';
import {View} from 'react-native';
import PageWrapper from '@shared/components/page-wrapper';
import SearchBar from '@shared/components/search-bar';
import TransactionHistoryComponent from '@features/home/components/transaction-history-component';
import TabsComponent from '@features/payment/components/tabs-component';
import BeneficiaryList from '@features/payment/components/beneficiary-list';

type options = 'transactions' | 'beneficiaries';

const PayFromHistory = () => {
  const [searchValue, setSearchValue] = useState<string>('');
  const [selectedOption, setSelectedOption] = useState<options>('transactions');



  return (
    <PageWrapper
      title={'Pay from History'}
      subtitle={'Pay from History or Beneficiaries'}>
      <View className={'flex-1'}>
        <TabsComponent labelArray={['Transactions', 'Beneficiaries']} handlePress={(label)=> setSelectedOption(label as options)}/>
        <View className={'h-4'} />
        <SearchBar
          onChangeText={setSearchValue}
          placeholder="Search..."
          value={searchValue}
        />
        <View className={'h-4'} />
        {selectedOption === 'transactions' && <TransactionHistoryComponent  source={'pay'}/>}
        {selectedOption === 'beneficiaries' && <BeneficiaryList />}
      </View>
    </PageWrapper>
  );
};

export default PayFromHistory;
