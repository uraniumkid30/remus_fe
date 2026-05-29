import React from 'react';
import {View} from 'react-native';
import PageWrapper from '@shared/components/page-wrapper';
import SingleBeneficiaryOptionItem from '@features/home/components/single-beneficiary-option-item';
import {addAccountSvg, scanSvg, uploadSvg} from '@assets/svgs/SvgConstants.ts';
import Text from '@shared/components/text-component';

const AddBeneficiary = ({navigation}) => {
  return (
    <PageWrapper
      title={'Add beneficiary'}
      subtitle={'Select method to add beneficiary'}
      leftContent={<Text className={'underline'}>Need help?</Text>}
    >
      <View className={'flex-1'}>
        <SingleBeneficiaryOptionItem
          icon={scanSvg}
          text={'Scan Remus QR code'}
          handlePress={() => navigation.navigate('UploadQrCode', {isPayment: false, isCamera: true})}
        />
        <View className={'h-4'} />
        <SingleBeneficiaryOptionItem
          icon={uploadSvg}
          text={'Upload Remus QR code'}
          handlePress={() =>
            navigation.navigate('UploadQrCode', {isPayment: false})
          }        />
        {/* <View className={'h-4'} />
        <SingleBeneficiaryOptionItem
          icon={addAccountSvg}
          text={'Add a bank account'}
          handlePress={() => navigation.navigate('AddWithdrawalAccount', {type: 'beneficiary'})}
        /> */}
      </View>
    </PageWrapper>
  );
};

export default AddBeneficiary;
