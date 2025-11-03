import React from 'react';
import styles from './styles';
import {Text, View} from 'react-native';
import {SvgXml} from 'react-native-svg';
import {
  searchIcon,
  transactionFeeIcon,
  transactionID,
  transactionStatus,
} from '@assets/svgs/SvgConstants';

export interface TransactionInfoProps {
  data: string[];
}
const TransactionDetailsCard: React.FC<TransactionInfoProps> = ({data}) => {
  const transactionDetails = [
    {id: '1', icon: transactionID, label: 'Transaction ID'},
    {id: '2', icon: transactionStatus, label: 'Transaction status'},
    {id: '3', icon: transactionFeeIcon, label: 'Transaction fee'},
  ];
  return (
    <View style={styles.container}>
      {transactionDetails.map((item, index) => (
        <View key={item.id} style={styles.row}>
          <View style={styles.secondRow}>
            <SvgXml xml={item.icon} />
            <Text style={styles.label}>{item.label}</Text>
          </View>

          <Text style={[styles.value, index === 1 ? styles.unpaidText : null]}>
            {data[index]}
          </Text>
        </View>
      ))}
    </View>
  );
};

export default TransactionDetailsCard;
