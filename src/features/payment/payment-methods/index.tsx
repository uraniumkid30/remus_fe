import React from 'react';
import {View} from 'react-native';
import Text from '@shared/components/text-component';
import SingleBeneficiaryOptionItem from '@features/home/components/single-beneficiary-option-item';
import {addAccountSvg, scanSvg, uploadSvg} from '@assets/svgs/SvgConstants.ts';
import PageWrapper from '@shared/components/page-wrapper';

const PaymentMethods = ({navigation}) => {
  return (
    <PageWrapper
      title={'Scan to Pay'}
      subtitle={'Choose a scan to pay method to continue'}
      leftContent={<Text className={'underline'}>Need help?</Text>}>
      <View className={'flex-1'}>
        <SingleBeneficiaryOptionItem
          icon={scanSvg}
          text={'Scan with phone camera'}
          handlePress={() => navigation.navigate('UploadQrCode', {isPayment: true, isCamera: true})}
        />
        <View className={'h-4'} />
        <SingleBeneficiaryOptionItem
          icon={uploadSvg}
          text={'Upload QR code from phone gallery'}
          handlePress={() =>
            navigation.navigate('UploadQrCode', {isPayment: true})
          }
        />
        {/* <View className={'h-4'} />
        <SingleBeneficiaryOptionItem
          icon={addAccountSvg}
          text={'Pay From history'}
          handlePress={() =>
            navigation.navigate('PayFromHistory')
          }
        /> */}
      </View>
    </PageWrapper>
  );
};

export default PaymentMethods;
