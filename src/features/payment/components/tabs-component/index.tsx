import React, {FC, useState} from 'react';
import styles from './styles'
import {Pressable, View} from 'react-native';
import Text from '@shared/components/text-component';

interface  ITabsComponent {
  labelArray: string[]
  handlePress: (label: string) => void
}

const TabsComponent: FC<ITabsComponent>= ({labelArray, handlePress}) => {

  const [selectedLabel, setSelectedLabel] = useState<string>(labelArray[0]);

  const handleTabPress = (label: string) => {
    setSelectedLabel(label);
    handlePress(label?.toLowerCase());
  }
  const SingleTab = ({label, handlePress, active}: {label : string, handlePress: (item: string) => void, active: boolean}) => {

    const onPress = () => {
      handlePress(label);
    }


    return (
      <Pressable
        onPress={onPress}
        className={`h-11 ${active ? 'bg-accent' : 'bg-white'}   flex-1 justify-center items-center rounded-full`}>
        <Text className={`${active ? 'text-white' : 'text-black'}`}>{label}</Text>
      </Pressable>
    )
  }

  return (
    <View style={styles.container}>
      {labelArray?.map((item) => (
        <SingleTab key={item} active={selectedLabel === item} label={item} handlePress={(label) => handleTabPress(label)}/>
      ))}

    </View>
  )
};

export default TabsComponent;
