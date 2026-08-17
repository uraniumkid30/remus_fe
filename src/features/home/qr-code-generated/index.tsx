import PageWrapper from '@shared/components/page-wrapper';
import React, { useRef, useState } from 'react';
import { Image, PermissionsAndroid, Platform, ScrollView, Text, View } from 'react-native';
import styles from './styles';
import { QRGeneratedCodeImage } from '@assets/images';
import PrimaryButton from '@shared/components/primary-button';
import { SvgXml } from 'react-native-svg';
import ViewShot from 'react-native-view-shot';
import { CameraRoll } from '@react-native-camera-roll/camera-roll';
import { showMessage } from 'react-native-flash-message';
import { downloadQr, shareDetailsIcon } from '@assets/svgs/SvgConstants';
import SecondaryButton from '@shared/components/secondary-button';
import { useAppSelector } from '@shared/state/store';
import { shareImage } from '@utils/index';

const QRCodeGenerated = ({ navigation, route }) => {
  const screen = route?.params?.screenType;
  // A freshly requested payment passes its generated QR image; otherwise fall
  // back to the user's static account QR from their profile.
  const requestedQrImage = route?.params?.qrImage;
  const profileQrImage = useAppSelector(state => state.profile.data?.qr_image);
  const qrImage = requestedQrImage ?? profileQrImage;
  const qrRef = useRef<ViewShot>(null);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [isSharing, setIsSharing] = useState<boolean>(false);

  // On Android 9 (API 28) and below, saving to the gallery needs write permission.
  const hasGalleryPermission = async () => {
    if (Platform.OS !== 'android' || Platform.Version >= 29) {
      return true;
    }
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      {
        title: 'Save QR code',
        message: 'Remus needs permission to save the QR code to your gallery.',
        buttonPositive: 'OK',
        buttonNegative: 'Cancel',
      },
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  };

  const handleShareQr = async () => {
    if (isSharing || !qrRef.current?.capture) {
      return;
    }
    setIsSharing(true);
    try {
      const tmpUri = await qrRef.current.capture();
      await shareImage(
        tmpUri,
        screen === 'request'
          ? 'Scan this QR code to pay me on Remus.'
          : 'Scan this QR code to send money to my Remus wallet.',
        'Share QR code',
      );
    } finally {
      setIsSharing(false);
    }
  };

  const handleDownloadQr = async () => {
    if (isDownloading || !qrRef.current?.capture) {
      return;
    }
    setIsDownloading(true);
    try {
      if (!(await hasGalleryPermission())) {
        showMessage({
          message: 'Permission needed',
          description: 'Allow gallery access to download the QR code.',
          type: 'warning',
        });
        return;
      }

      const tmpUri = await qrRef.current.capture();
      await CameraRoll.save(tmpUri, { type: 'photo', album: 'Remus' });

      showMessage({
        message: 'QR code downloaded',
        description: 'Saved to your photo gallery.',
        type: 'success',
      });
    } catch (error) {
      showMessage({
        message: 'Download failed',
        description: 'Could not save the QR code. Please try again.',
        type: 'danger',
      });
    } finally {
      setIsDownloading(false);
    }
  };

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
            <ViewShot
              ref={qrRef}
              options={{ fileName: 'remus-qr-code', format: 'png', quality: 1 }}
              style={{ backgroundColor: '#fff', padding: 16, borderRadius: 12 }}
            >
              <Image
                source={qrImage ? { uri: qrImage } : QRGeneratedCodeImage}
                style={{ height: 200, width: 200 }}
              />
            </ViewShot>
          </View>
          {screen === 'request' ? (
            <View style={{ gap: 20, marginTop: 30 }}>
              <PrimaryButton
                gradient={true}
                text={isSharing ? 'Sharing...' : 'Share details'}
                handlePress={handleShareQr}
                icon={<SvgXml xml={shareDetailsIcon} />}
              />
              <SecondaryButton
                handlePress={handleDownloadQr}
                text={isDownloading ? 'Downloading...' : 'Download QR code'}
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
                  handlePress={handleDownloadQr}
                  text={isDownloading ? 'Downloading...' : 'Download'}
                  hasIcon
                  icon={downloadQr}
                />
              </View>
              <View className="flex-1">
                <PrimaryButton
                  handlePress={handleShareQr}
                  text={isSharing ? 'Sharing...' : 'Share'}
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

