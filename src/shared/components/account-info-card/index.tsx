import {
  accountProfile,
  accountNumber,
  bank,
  bankLogo,
} from '@assets/svgs/SvgConstants';
import React from 'react';
import styles from './styles';
import {Text, View} from 'react-native';
import {SvgXml} from 'react-native-svg';
export interface AccountInfoCardProps {
  data: string[];
}

const AccountInfoCard: React.FC<AccountInfoCardProps> = ({data}) => {
  const CardDetails = [
    {id: '1', icon: bank},
    {id: '2', icon: accountNumber},
    {id: '3', icon: accountProfile},
  ];
  return (
    <View style={styles.container}>
     <View>
     {CardDetails.map((item, index) => (
        <View key={item.id} style={styles.row}>
          <View style={styles.secondRow}>
            <SvgXml xml={item.icon} />
            <Text style={styles.value}>{data[index]}</Text>
          </View>
        </View>
      ))}
     </View>
      <SvgXml xml={bankLogo} />
    </View>
  );
};

export default AccountInfoCard;
