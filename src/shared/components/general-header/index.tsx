import React from 'react';
import styles from './styles';
import {View} from 'react-native';
import Text from '@shared/components/text-component';

interface IGeneralHeader {
  title: string,
  subtitle?: string
}

const GeneralHeader = ({title, subtitle}: IGeneralHeader) => {

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
};

export default GeneralHeader;
