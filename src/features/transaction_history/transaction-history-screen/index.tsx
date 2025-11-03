import React, {useState} from 'react';
import {Platform, View} from 'react-native';
import PageWrapper from '@shared/components/page-wrapper';
import SearchBar from '@shared/components/search-bar';
import TransactionHistoryComponent from '@features/home/components/transaction-history-component';
import PrimaryButton from '@shared/components/primary-button';

const TransactionHistoryScreen = () => {
  const [searchValue, setSearchValue] = useState<string>('');
  return (
    <PageWrapper title={'Transaction History'}>
      <View className={'flex-1'}>
        <SearchBar
          onChangeText={setSearchValue}
          placeholder="Search..."
          value={searchValue}
        />
        <View className={'h-10'} />
        <TransactionHistoryComponent />

        <PrimaryButton
          gradient={true}
          text={'Request bank statement'}
          handlePress={() => console.log('I am downloading bank statement')}
        />
        <View className={Platform.OS === 'ios' ? '' : 'h-6'} />
      </View>
    </PageWrapper>
  );
};

export default TransactionHistoryScreen;
