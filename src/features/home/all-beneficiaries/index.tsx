import React from 'react';
import {FlatList, Image, Pressable, View} from 'react-native';
import PageWrapper from '@shared/components/page-wrapper';
import Text from '@shared/components/text-component';
import {AddIconSvg} from '@features/home/HomeSvgs.tsx';
import {EmptyBeneficiary} from '@assets/images';
import {useAppSelector} from '@shared/state/store.ts';
import {IBeneficiary} from '@services/beneficiaryService';

const AllBeneficiaries = ({navigation}) => {
  const beneficiaries = useAppSelector(
    state => state.beneficiaries.results ?? [],
  );

  const renderItem = ({item}: {item: IBeneficiary}) => {
    const displayName =
      item.name ||
      `${item.first_name ?? ''} ${item.last_name ?? ''}`.trim() ||
      'Unknown';

    return (
      <Pressable
        onPress={() =>
          navigation.navigate('UploadQrCode', {isPayment: true, details: item})
        }
        className="bg-white mb-2 w-full rounded-full flex-row justify-between items-center py-3 px-4"
      >
        <View className="flex-row items-center">
          <View className="w-11 h-11 mr-3 rounded-2xl justify-center bg-veryLightBlueBg items-center">
            {item.image ? (
              <Image
                source={{uri: item.image}}
                className="w-11 h-11 rounded-2xl"
              />
            ) : (
              <Text className="font-[Lato-700]">
                {displayName.charAt(0).toUpperCase()}
              </Text>
            )}
          </View>
          <Text className="font-[Lato-700] text-base">{displayName}</Text>
        </View>
        {item.wallet_id && (
          <Text className="font-[Lato-400] text-sm text-[#677189]">
            {item.wallet_id}
          </Text>
        )}
      </Pressable>
    );
  };

  return (
    <PageWrapper
      title={'Beneficiaries'}
      subtitle={'Tap a beneficiary to send money'}
      leftContent={
        <Pressable
          onPress={() => navigation.navigate('AddBeneficiary')}
          className="flex-row items-center"
        >
          <AddIconSvg color="#0099FF" />
          <Text className="font-[Lato-700] text-[#0099FF] text-xs ml-1">
            Add
          </Text>
        </Pressable>
      }
    >
      {beneficiaries.length > 0 ? (
        <FlatList
          data={beneficiaries}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: 24}}
        />
      ) : (
        <View className="flex-1 items-center justify-center">
          <Image source={EmptyBeneficiary} />
          <View className="h-6" />
          <Text className="text-center text-[#677189]">
            You have not saved a beneficiary yet
          </Text>
          <View className="h-8" />
          <Pressable
            onPress={() => navigation.navigate('AddBeneficiary')}
            className="flex-row items-center"
          >
            <AddIconSvg color="#0099FF" />
            <Text className="text-accent text-base ml-2">Add beneficiary</Text>
          </Pressable>
        </View>
      )}
    </PageWrapper>
  );
};

export default AllBeneficiaries;
