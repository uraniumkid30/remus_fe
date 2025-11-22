import React, { useState } from 'react';
import styles from './styles';
import { FlatList, Image, Pressable, View } from 'react-native';
import Text from '@shared/components/text-component';
import { transactionDetails } from '@shared/constants/trannsactionDetails.ts';
import TransactionHistoryCard from '@features/home/components/transaction-history-card';
import { TransactionHistoryImage } from '@assets/images';
import { dropdown } from '@assets/svgs/SvgConstants.ts';
import { SvgXml } from 'react-native-svg';

interface ITransactionHistoryComp {
  source?: 'home' | 'pay';
}

const TransactionHistoryComponent = ({ source }: ITransactionHistoryComp) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedInterval, setSelectedInterval] = useState('Today');

  const interval = ['Today', 'This week', 'This month', 'This year'];

  const renderItem = ({ item }: any) => {
    return <TransactionHistoryCard item={item} source={source} />;
  };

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

      {transactionDetails.length > 1 ? (
        <FlatList
          data={transactionDetails}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          keyExtractor={item => item.id.toString()}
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
