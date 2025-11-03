import React, {FC} from 'react';
import styles from './styles';
import {FlatList, Image, Pressable, View} from 'react-native';
import SingleBenficiaryCard from '@features/home/components/single-benficiary-card';
import Text from '@shared/components/text-component';
import {beneficiaryDetails, IBeneficiaryDetails} from '@shared/constants/trannsactionDetails.ts';
import {EmptyBeneficiary, TransactionHistoryImage} from '@assets/images';
import {SvgXml} from 'react-native-svg';
import {plusIcon} from '@assets/svgs/SvgConstants.ts';
import {useNavigation} from '@react-navigation/native';

interface IBeneficiaryListComp {
  source?: 'home' | 'pay'
}
const BeneficiaryList: FC<IBeneficiaryListComp> = ({source}) => {

  const navigation = useNavigation();
  const renderItem = ({item} : {item: IBeneficiaryDetails}) => {
    return <SingleBenficiaryCard item={item}/>;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Beneficiaries</Text>
      </View>
      {beneficiaryDetails.length > 1 ? (
        <FlatList
          data={beneficiaryDetails}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          keyExtractor={item => item.id.toString()}
        />
      ) : (
        <View style={styles.imageContainer}>
          <Image source={EmptyBeneficiary} />
          <Text style={styles.imageText}>
            You have not saved a beneficiary yet
          </Text>
          <View className={'h-8'}/>
          <Pressable onPress={() => navigation.navigate('AddBeneficiary')} className={'flex-row items-center'}>
            <SvgXml xml={plusIcon} />
            <Text className={'text-accent text-base text-bold ml-2'}>Add beneficiary</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

export default BeneficiaryList;
