import React, {useRef, useState} from 'react';
import {Image, View} from 'react-native';
import Text from '@shared/components/text-component';
import PageWrapper from '@shared/components/page-wrapper';
import {SvgXml} from 'react-native-svg';
import ViewShot from 'react-native-view-shot';
import {
  bankLogo,
  copy,
  shareIcon,
  smallRemusLogo,
} from '@assets/svgs/SvgConstants.ts';
import styles from '@shared/components/qr-scan-result-component/styles.ts';
import {QRCodeImage} from '@assets/images';
import PrimaryButton from '@shared/components/primary-button';
import {useAppSelector} from '@shared/state/store';
import {shareImage} from '@utils/index';

interface IAccountComp {
  accountNumber: string;
  bankName: string;
  accountName: string;
}



const AccountComp = ({accountName, accountNumber,bankName}: IAccountComp) => {
  return (
    <View
      className={
        'bg-white flex-col justify-center p-4 self-center mb-8 rounded-3xl h-48 w-full shadow-xl'
      }>
      <Text className={'text-xs text-icon'}>Account number</Text>
      <View className={'flex-1 flex-row items-center justify-between'}>
        <Text className={'text-4xl leading-9 text-icon font-bold'}>{accountNumber}</Text>
        <View className={'flex-row p-1 border border-secondaryOutline rounded-lg items-center ml-3'}>
          <SvgXml xml={copy} />
          <Text className={'text-accent ml-1'}>Copy</Text>
        </View>
      </View>

      <Text className={'text-xs text-icon'}>Bank name</Text>
      <View className={'flex-1 items-center flex-row'}>
        <SvgXml xml={bankLogo} />
        <Text className={'ml-3 text-base'}>{bankName}</Text>
      </View>

      <Text className={'text-xs text-icon'}>Account name</Text>
      <Text className={'text-base'}>{accountName}</Text>

    </View>

  );
};

const RequestFund = () => {
  const qrImage = useAppSelector(state => state.profile.data?.qr_image);
  const cardRef = useRef<ViewShot>(null);
  const [isSharing, setIsSharing] = useState<boolean>(false);

  const handleShare = async () => {
    if (isSharing || !cardRef.current?.capture) {
      return;
    }
    setIsSharing(true);
    try {
      const tmpUri = await cardRef.current.capture();
      await shareImage(
        tmpUri,
        'Send money to my Remus wallet.\n' +
          'Account Name: Oluwatobiobi Chinedu Abdullabi\n' +
          'Account Number: 9087654321',
        'Share account details',
      );
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <>
      <ViewShot
        ref={cardRef}
        options={{fileName: 'remus-account', format: 'png', quality: 1}}
        style={{backgroundColor: '#fff', borderRadius: 24}}>
        <View
          className={
            'bg-white flex-col justify-center p-4 self-center mb-8 rounded-3xl w-full shadow-xl'
          }>
          <View className={'mx-auto'}>
            <SvgXml xml={smallRemusLogo} style={styles.absolute} />
            <Image
              source={qrImage ? {uri: qrImage} : QRCodeImage}
              className={'w-72 h-72 my-auto'}
            />
          </View>
          <View
            className={
              'mt-5 bg-secondaryOutline w-full mx-auto flex-row items-center rounded-xl px-4 py-4'
            }>
            <View className={'bg-veryLightRedBg rounded-xl p-3'}>
              <SvgXml xml={bankLogo} />
            </View>
            <View className={'ml-3'}>
              <Text className={'text-text text-bold'}>
                {'Oluwatobiobi \n Chinedu Abdullabi'}
              </Text>
              <View className={'flex-row items-center mt-2'}>
                <Text>9087654321</Text>
                <View className={'flex-row items-center ml-3'}>
                  <SvgXml xml={copy} />
                  <Text className={'text-accent ml-1'}>Copy</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ViewShot>

      <PrimaryButton
        icon={<SvgXml xml={shareIcon} />}
        gradient={true}
        text={isSharing ? 'Sharing...' : 'Share details'}
        handlePress={handleShare}
      />
    </>
  );
};

const AddFundMethod = ({route}) => {
  const type = route?.params?.type;

  return (
    <PageWrapper
      title={'Add Fund'}
      subtitle={
        type === 'bank_transfer'
          ? 'Fund wallet by making bank transfer to the following account number'
          : 'Copy account number or share details'
      }>
      <View className={'flex-1 space-between pb-12'}>
        <View className={'flex-1'}>
          {type === 'bank_transfer' ? <AccountComp accountName={'Oluwatobi Chinedu Abdullahi'} accountNumber={'9087654321'} bankName={'United Bank for Africa'}/> : <RequestFund />}
        </View>

        <View className={'mt-auto flex-row justify-center w-full'}>
          <Text className={'text-sm text-light'}>Need help?</Text>
          <Text className={'text-accent text-sm text-light ml-2'}>
            Chat with us
          </Text>
        </View>
      </View>
    </PageWrapper>
  );
};

export default AddFundMethod;
