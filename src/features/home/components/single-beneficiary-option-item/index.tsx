import React from 'react';
import styles from './styles';
import {Pressable, View} from 'react-native';
import Text from '@shared/components/text-component';
import {SvgXml} from 'react-native-svg';
import {palette} from '@styles/palette.ts';

export interface ISingleBeneficiaryOptionItem {
  icon: string;
  text: string;
  handlePress: () => void;
}

const SingleBeneficiaryOptionItem = ({
  icon,
  text,
  handlePress
}: ISingleBeneficiaryOptionItem) => {
  return (
    <Pressable
      onPress={handlePress}
      style={styles.shadowStyle}
      className="bg-white mb-2 w-full rounded-full flex-row items-center py-3 px-4">
        <View
          className={
            `w-10 h-10 mr-2 rounded-full bg-[#09f] justify-center items-center`
          }>
          <SvgXml xml={icon} />
        </View>
          <Text className="font-[Lato-700] text-base">{text}</Text>
    </Pressable>
  );
};

export default SingleBeneficiaryOptionItem;
