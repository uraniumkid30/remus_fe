import PageWrapper from '@shared/components/page-wrapper';
import React from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import styles from './styles';
import { QRGeneratedCodeImage } from '@assets/images';
import PrimaryButton from '@shared/components/primary-button';
import { SvgXml } from 'react-native-svg';
import { downloadQr, shareDetailsIcon } from '@assets/svgs/SvgConstants';
import SecondaryButton from '@shared/components/secondary-button';
import { useAppSelector } from '@shared/state/store';

const QRCodeGenerated = ({ navigation, route }) => {
  const screen = route?.params?.screenType;
  const qrImage = useAppSelector(state => state.profile.data?.qr_image);

  return (
    <PageWrapper
      title={screen === 'request' ? 'QR Code Generated' : 'Your QR Code'}
      subtitle={
        screen === 'request'
          ? 'Share this QR code with the recipient to receive payment.'
          : 'QR code is unique to your account.Scan to receive money into your wallet.'
      }
    >
      <ScrollView style={styles.mainContainer}>
        <View>
          <View style={{ justifyContent: 'center', alignItems: 'center' }}>
            <Image
            source={qrImage ? {uri: qrImage} : QRGeneratedCodeImage}
            style={{height: 200, width: 200}}
          />
          </View>
          {screen === 'request' ? (
            <View style={{ gap: 20, marginTop: 30 }}>
              <PrimaryButton
                gradient={true}
                text={'Share details'}
                handlePress={() => {}}
                icon={<SvgXml xml={shareDetailsIcon} />}
              />
              <SecondaryButton
                handlePress={() => {}}
                text="Download QR code"
                hasIcon
                icon={downloadQr}
              />
            </View>
          ) : (
            <View
              className="flex-row justify-between space-x-4"
              style={{ marginTop: 50, marginBottom: 10 }}
            >
              <View className="flex-1">
                <SecondaryButton
                  handlePress={()=>{}}
                  text="Download"
                  hasIcon
                  icon={downloadQr}
                />
              </View>
              <View className="flex-1">
                <PrimaryButton
                  handlePress={() => {}}
                  text="Share"
                  gradient={true}
                  icon={<SvgXml xml={shareDetailsIcon} />}
                />
              </View>
            </View>
          )}
        </View>
        <View style={styles.helpChatView}>
          <Text style={styles.helpText}>
            Need help? <Text style={styles.chatText}>Chat with us</Text>
          </Text>
        </View>
      </ScrollView>
    </PageWrapper>
  );
};

export default QRCodeGenerated;

