import PageWrapper from '@shared/components/page-wrapper';
import React from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import styles from './styles';
import { QRGeneratedCodeImage } from '@assets/images';
import PrimaryButton from '@shared/components/primary-button';
import { SvgXml } from 'react-native-svg';
import { download, downloadFile, downloadQr, shareDetailsIcon } from '@assets/svgs/SvgConstants';
import SecondaryButton from '@shared/components/secondary-button';

const QRCodeGenerated = ({ navigation }) => {
  return (
    <PageWrapper
      title={'QR Code Generated'}
      subtitle={'Share this QR code with the recipient to receive payment.'}
    >
      <ScrollView style={styles.mainContainer}>
        <View>
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          <Image source={QRGeneratedCodeImage} height={126} width={126} />
        </View>
        <View style={{ gap: 20, marginTop: 30 }}>
          <PrimaryButton
            gradient={true}
            text={'Share details'}
            handlePress={() => {
              navigation.navigate('QRCodeGenerated');
            }}
            icon={<SvgXml xml={shareDetailsIcon} />}
          />
          <SecondaryButton
            handlePress={() => navigation.navigate('SignInOptions')}
            text="Download QR code"
            hasIcon
            icon={downloadQr}
          />
        </View>
        </View>
        <View style={styles.helpChatView}>
          <Text style={styles.helpText}>Need help? <Text style={styles.chatText}>
            Chat with us
          </Text></Text>
        </View>
      </ScrollView>
    </PageWrapper>
  );
};

export default QRCodeGenerated;
