import {creditArrow, debitArrow, download} from '@assets/svgs/SvgConstants.ts';
import PageWrapper from '@shared/components/page-wrapper';
import React, {useRef, useState} from 'react';
import {
  PermissionsAndroid,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import {SvgXml} from 'react-native-svg';
import {showMessage} from 'react-native-flash-message';
import ViewShot from 'react-native-view-shot';
import {CameraRoll} from '@react-native-camera-roll/camera-roll';
import styles from './styles.ts';
import {useRoute} from '@react-navigation/native';
import PrimaryButton from '@shared/components/primary-button';
import {shareImage} from '@utils/index';

// Normalises whatever a caller passes (e.g. "₦1,000.00", "1000.00", "$150",
// "NGN 5000") into a single, consistent "NGN 1,000.00" display value.
const formatNaira = (value?: string | number | null) => {
  if (value === undefined || value === null || value === '') {
    return 'NGN 0.00';
  }
  const numeric =
    typeof value === 'number'
      ? value
      : parseFloat(String(value).replace(/[^0-9.-]/g, ''));
  if (isNaN(numeric)) {
    return `NGN ${value}`;
  }
  return `NGN ${numeric.toLocaleString('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

type DetailRowProps = {
  label: string;
  value: string;
  isBold?: boolean;
  statusStyle?: object;
};

const DetailRow: React.FC<DetailRowProps> = ({
  label,
  value,
  isBold,
  statusStyle,
}) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>
    <Text style={[styles.value, statusStyle]}>{value}</Text>
  </View>
);

const Receipt = ({navigation}) => {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [isSharing, setIsSharing] = useState<boolean>(false);
  const receiptRef = useRef<ViewShot>(null);

  const route = useRoute();
  const {
    title,
    name,
    date,
    time,
    amount,
    transactionId,
    status,
    charges,
    description,
    total,
    type,
  } = route.params;

  // On Android 9 (API 28) and below, saving to the gallery needs write permission.
  const hasGalleryPermission = async () => {
    if (Platform.OS !== 'android' || Platform.Version >= 29) {
      return true;
    }
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      {
        title: 'Save receipt',
        message: 'Remus needs permission to save the receipt to your gallery.',
        buttonPositive: 'OK',
        buttonNegative: 'Cancel',
      },
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  };

  const handleShare = async () => {
    if (isSharing || !receiptRef.current?.capture) {
      return;
    }
    setIsSharing(true);
    try {
      const tmpUri = await receiptRef.current.capture();
      await shareImage(
        tmpUri,
        `Receipt for ${formatNaira(total)} on Remus.`,
        'Share receipt',
      );
    } finally {
      setIsSharing(false);
    }
  };

  const handleDownload = async () => {
    if (isDownloading || !receiptRef.current?.capture) {
      return;
    }
    setIsDownloading(true);
    try {
      if (!(await hasGalleryPermission())) {
        showMessage({
          message: 'Permission needed',
          description: 'Allow gallery access to download the receipt.',
          type: 'warning',
        });
        return;
      }

      // Capture the receipt card as a PNG, then save it to the photo gallery.
      const tmpUri = await receiptRef.current.capture();
      await CameraRoll.save(tmpUri, {type: 'photo', album: 'Remus'});

      showMessage({
        message: 'Receipt downloaded',
        description: 'Saved to your photo gallery.',
        type: 'success',
      });
    } catch (error) {
      showMessage({
        message: 'Download failed',
        description: 'Could not save the receipt image. Please try again.',
        type: 'danger',
      });
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <PageWrapper
      title={type !== 'withdraw' ? title : 'Your Receipt'}
      leftContent={
        <Pressable
          onPress={handleDownload}
          disabled={isDownloading}
          hitSlop={10}>
          <SvgXml xml={download} />
        </Pressable>
      }>
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <ViewShot
          ref={receiptRef}
          options={{fileName: 'remus-receipt', format: 'png', quality: 1}}
          style={styles.captureArea}>
          <View style={styles.receiptCard}>
          {type !== 'withdraw' && (
            <View style={styles.profileContainer}>
              <View style={styles.avatarBackgrround}>
                <View
                  style={
                    type === 'Debit' ? styles.debitCard : styles.creditCard
                  }>
                  <Text
                    style={
                      type === 'Debit'
                        ? styles.debitInitial
                        : styles.creditInitial
                    }>
                    {name?.charAt(0)}
                  </Text>
                </View>
              </View>
              <View style={styles.debitRow}>
                <SvgXml xml={type === 'Debit' ? debitArrow : creditArrow} />
                <Text
                  style={
                    type === 'Debit' ? styles.debitText : styles.creditText
                  }>
                  {type}
                </Text>
              </View>
            </View>
          )}

          <View style={[styles.secondSection, type === 'withdraw' && {marginTop: 10}]}>
            <View style={styles.nameDate}>
              <Text style={styles.name}>
                {type === 'withdraw' ? 'Wallet Top Up' : name}
              </Text>
              <View style={{alignItems: 'flex-end'}}>
                <Text style={styles.date}>{date}</Text>
                <Text style={styles.date}>{time}</Text>
              </View>
            </View>
            {
              type !== 'withdraw'&&(
                <View style={styles.bankContainer}>
                  <Text style={styles.accountNUmber}>******3475</Text>
                  <Text style={styles.bank}>UBA Bank</Text>
                </View>
              )
            }

            <View style={styles.divider} />

            <DetailRow label="Amount" value={formatNaira(amount)} />
            <DetailRow label="Transaction ID" value={transactionId} />
            <DetailRow
              label="Status"
              value={status}
              statusStyle={
                status === 'Paid' ? styles.statusPaid : styles.statusPending
              }
            />
            <DetailRow label="Charges" value={formatNaira(charges)} />
            <DetailRow label="Description" value={description} />

            <View style={styles.divider} />

            <DetailRow label="Total" value={formatNaira(total)} isBold />

            <View style={styles.divider} />

            <Text style={styles.paymentText}>
              Paid with <Text style={styles.chatLink}>Remus</Text>
            </Text>

            <Text style={styles.helpText}>
              Need help? <Text style={styles.chatLink}>Chat with Us</Text>
            </Text>
          </View>
          </View>
        </ViewShot>
        <View style={styles.shareButtonWrap}>
          <PrimaryButton
            gradient={true}
            handlePress={handleShare}
            text={isSharing ? 'Sharing...' : 'Share receipt'}
          />
        </View>
      </ScrollView>
    </PageWrapper>
  );
};

export default Receipt;
