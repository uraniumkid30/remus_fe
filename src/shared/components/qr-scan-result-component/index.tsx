import React, {FC} from 'react';
import styles from './styles';
import {Image, View} from 'react-native';
import {QRCodeImage} from '@assets/images';
import {SvgXml} from 'react-native-svg';
import {danger, smallRemusLogo, verify} from '@assets/svgs/SvgConstants.ts';
import Text from '@shared/components/text-component';

interface IQrScanResultComponent {
  status?: boolean;
  name?: string;
  image?: string;
}


const QrScanResultComponent: FC<IQrScanResultComponent> = ({status = false, name = 'Ngozi Rachael', image}) => {

  return (
    <View className={'flex align-center w-full'}>
      <View className={'bg-white flex flex-row  justify-center self-center rounded-2xl w-60 h-56'}>
        {status && (
          <View style={styles.absolute} pointerEvents="none">
            <SvgXml xml={smallRemusLogo} />
          </View>
        )}
        <Image source={image ? {uri: image} : QRCodeImage} height={196} width={196} className={'my-auto'}/>
      </View>
      <View className={'h-3'}/>

      <View className={`flex-row justify-center  ${status ? 'bg-[#E2F1FC]' : 'bg-[#FF7CCB33]'}  rounded-lg py-1 px-2.5 self-center`}>
        <SvgXml xml={status ? verify : danger} />
        <Text className={'ml-5'}>{status ? 'Account confirmed' : 'Can’t find account'}</Text>
      </View>
      <View className={'h-8'}/>
      <Text className={'text-center'}>{status ? name : 'This seems not to be a Remus code \n Please, scan a Remus code'}</Text>
    </View>
  )
};

export default QrScanResultComponent;
