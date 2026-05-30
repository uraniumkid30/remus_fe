import React, {useEffect, useState} from 'react';
import styles from './styles';
import {FlatList, Image, Pressable, View} from 'react-native';
import Text from '@shared/components/text-component';
import {ITransactionDetails} from '@shared/constants/trannsactionDetails.ts';
import TransactionHistoryCard from '@features/home/components/transaction-history-card';
import {TransactionHistoryImage} from '@assets/images';
import {dropdown} from '@assets/svgs/SvgConstants.ts';
import {SvgXml} from 'react-native-svg';
import {useAppDispatch, useAppSelector} from '@shared/state/store.ts';
import {walletService, ITransaction, isCreditTransaction} from '@services/walletService';
import {setTransactions} from '@features/home/slices/transactionSlice';

interface ITransactionHistoryComp {
  source?: 'home' | 'pay';
}

const toDisplayItem = (t: ITransaction, currentUserId?: string | null): ITransactionDetails => {
  const isCredit = isCreditTransaction(t, currentUserId);
  const dateStr = t.transaction_date || t.created_at;
  return {
    id: 0,
    name: t.counterpart_name || t.category?.replace(/_/g, ' ') || 'Transaction',
    image: '',
    type: isCredit ? 'Credit' : 'Debit',
    amount: `₦${parseFloat(t.amount).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`,
    date: new Date(dateStr).toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric'}),
    description: t.narration || t.category?.replace(/_/g, ' ') || '',
    status: t.status,
    charges: t.fee ? `₦${t.fee}` : '₦0.00',
    total: t.amount,
    transactionId: t.reference,
    wallet_id: t.counterpart_wallet_id,
  };
};

const TransactionHistoryComponent = ({source}: ITransactionHistoryComp) => {
  const dispatch = useAppDispatch();
  const transactions = useAppSelector(state => state.transactions.data);
  const currentUserId = useAppSelector(state => state.auth.id);

  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedInterval, setSelectedInterval] = useState('Today');

  const interval = ['Today', 'This week', 'This month', 'This year'];

  useEffect(() => {
    walletService.getTransactions().then(res => {
      const raw = res.data as any;
      // api.ts interceptor unwraps {success, data:[...]} → raw is the array directly
      const results = Array.isArray(raw) ? raw : raw?.data ?? raw?.results ?? [];
      dispatch(setTransactions(results));
    }).catch(() => {});
  }, [dispatch]);

  const displayItems = transactions.map(t => toDisplayItem(t, currentUserId));

  const renderItem = ({item}: {item: ITransactionDetails}) => (
    <TransactionHistoryCard item={item} source={source} />
  );

  const handleDropdownSelect = (val: string) => {
    setSelectedInterval(val);
    setShowDropdown(prev => !prev);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Transactions</Text>
        <View className={'flex flex-row'}>
          {source !== 'pay' && source !== 'home' && (
            <Pressable
              className={'mr-5'}
              onPress={() => setShowDropdown(prev => !prev)}
              style={styles.headerPressable}
            >
              <Text style={styles.headerPressableText}>{'All'}</Text>
              <SvgXml xml={dropdown} />
            </Pressable>
          )}
          <Pressable
            onPress={() => setShowDropdown(prev => !prev)}
            style={styles.headerPressable}
          >
            <Text style={styles.headerPressableText}>{selectedInterval}</Text>
            <SvgXml xml={dropdown} />
          </Pressable>
        </View>
      </View>
      {showDropdown && (
        <View style={styles.dropdown}>
          {interval.map(val => (
            <Pressable
              key={val}
              onPress={() => handleDropdownSelect(val)}
              style={[
                styles.dropdownPressable,
                val === selectedInterval && styles.selectedItem,
              ]}
            >
              <Text style={styles.dropdownText}>{val}</Text>
            </Pressable>
          ))}
        </View>
      )}

      {displayItems.length > 0 ? (
        <FlatList
          data={displayItems}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, index) => item.transactionId || index.toString()}
        />
      ) : (
        <View style={styles.imageContainer}>
          <Image source={TransactionHistoryImage} />
          <Text style={styles.imageText}>
            Your transaction history appears here
          </Text>
        </View>
      )}
      {source === 'home' && <View style={styles.footer} />}
    </View>
  );
};

export default TransactionHistoryComponent;
