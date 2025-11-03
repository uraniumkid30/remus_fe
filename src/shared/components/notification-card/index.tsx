import {creditAlert, debitAlert} from '@assets/svgs/SvgConstants';
import React from 'react';
import styles from './styles';
import {Text, TouchableOpacity, View} from 'react-native';
import {SvgXml} from 'react-native-svg';

interface NotificationCardProps {
  type: 'credit' | 'debit';
  amount: string;
  time: string;
  date: string;
}

const NotificationCard: React.FC<NotificationCardProps> = ({
  type,
  amount,
  time,
  date,
}) => {
  const isCredit = type === 'credit';

  return (
    <View style={styles.card}>
      <View
        style={[
          styles.iconContainer,
          isCredit ? styles.creditBg : styles.debitBg,
        ]}>
        <SvgXml xml={isCredit ? creditAlert : debitAlert} style={styles.icon} />
      </View>
      <View style={styles.textContainer}>
        <View style = {styles.topText}>
        <Text style={styles.alertText}>
          {isCredit ? 'Credit alert !' : 'Debit alert !'}
        </Text>
        <Text style={styles.dateText}>{`${time} • ${date}`}</Text>
        </View>

        <Text style={styles.amountText}>
          Your account has been {isCredit ? 'credited' : 'debited'} NGN {amount}
        </Text>
        <TouchableOpacity>
          <Text style={styles.linkText}>Click to view details</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default NotificationCard;
