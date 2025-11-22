import React from 'react';
import styles from './styles';
import {TouchableOpacity, View} from 'react-native';
import {AddIconSvg} from '@features/home/HomeSvgs.tsx';
import Text from '@shared/components/text-component';


const AddFundCard = ({ onPress }) => {

  return (
    <TouchableOpacity onPress={onPress} className=" py-1.5 px-2.5 rounded-full justify-center items-center">
      <View className=" items-center">
        <View style={styles.addShadow} className="w-11 h-11 p-2.5 mr-2 rounded-full justify-center items-center">
          <AddIconSvg color="#32F900" />
        </View>
        <Text className="text-base font-[Lato] text-[#000915]">Add Money</Text>

      </View>
    </TouchableOpacity>
  );
};

export default AddFundCard;
