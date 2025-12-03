import { rightArrowIcon } from '@assets/svgs/SvgConstants';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import styles from './styles';

const BankOption = ({ icon, name, account, isSelected, onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, isSelected && styles.selectedContainer]}
    >
      <View style={styles.left}>
        <SvgXml xml={icon} />
        <View style={{ marginLeft: 12 }}>
          <Text style={styles.bankName}>{name}</Text>
          <Text style={styles.accountNumber}>{account}</Text>
        </View>
      </View>

      <SvgXml xml={rightArrowIcon} />
    </Pressable>
  );
};

export default BankOption;
