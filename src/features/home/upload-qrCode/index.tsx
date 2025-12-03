import React, { useEffect, useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, View } from 'react-native';
import styles from './styles';
import Text from '@shared/components/text-component';
import PageWrapper from '@shared/components/page-wrapper';
import Svg, { Rect, SvgXml } from 'react-native-svg';
import { palette } from '@styles/palette.ts';
import { addCircleSvg, roundTick } from '@assets/svgs/SvgConstants.ts';
import QrScanResultComponent from '@shared/components/qr-scan-result-component';
import PrimaryButton from '@shared/components/primary-button';
import StatusBottomSheet from '@shared/components/status-bottom-sheet';
import InputFieldWithLabel from '@shared/components/input-field-with-label';
import TransactionDetailsCard from '@shared/components/transaction-detais-card';
import NameInput from '@shared/components/name-input';
import { useAppDispatch } from '@shared/state/store.ts';
import QrScanner from '@shared/components/qr-scanner';
import { setVerifiedActionMethod } from '@features/payment/paymentSlices/onPaymentVerify.ts';
import {
  DocumentPickerResponse,
  pick,
  types,
} from '@react-native-documents/picker';

const UploadQrCode = ({ navigation, route }) => {
  const dispatch = useAppDispatch();

  // ROUTE PARAMS
  const isPayment = route?.params?.isPayment;
  const isCamera = route?.params?.isCamera;
  const existingDetails = route?.params?.details;

  // STATE
  const [accountConfirmed, setAccountConfirmed] = useState(!!existingDetails);
  const [status, setStatus] = useState(true);
  const [userDetails, setUserDetails] = useState(existingDetails || {});
  const [amount, setAmount] = useState(existingDetails?.amount || '');
  const [description, setDescription] = useState('');
  const [uploadedFile, setUploadedFile] =
    useState<DocumentPickerResponse | null>(null);
  const [statusVisible, setStatusVisible] = useState(false);
  

  // BUTTON TEXT LOGIC
  const buttonText = useMemo(() => {
    if (status && isPayment) return 'Confirm payment';
    if (status && !isPayment) return 'Confirm Beneficiary';
    if (!status && isPayment) return 'Scan Remus code';
    return 'Retry';
  }, [isPayment, status]);

  // FILE PICKER
  const openFilePicker = async () => {
    try {
      const result = await pick({
        allowMultiSelection: false,
        type: [types.images, types.pdf],
      });

      const file = result[0];
      setUploadedFile(file);
    } catch (err) {
      console.log('Picker error:', err);
    }
  };

  // HANDLE MAIN CTA
  const handleButtonClick = () => {
    if (isPayment) {
      dispatch(
        setVerifiedActionMethod(() =>
          navigation.navigate('PendingWithdrawalScreen', { isPayment: true }),
        ),
      );
      navigation.navigate('VerifyOptions');
    } else {
      setStatusVisible(true);
    }
  };

  // --- UI BLOCKS --------------------------------------------------

  /** 1️⃣ When user has scanned QR or passed existing details */
  const renderConfirmedDetails = () => (
    <>
      <QrScanResultComponent
        status={status}
        name={`${userDetails?.first_name} ${userDetails?.last_name}`}
        image={userDetails?.image}
      />

      {isPayment && status && (
        <>
          <Text className="text-center mb-3">Complete form to proceed</Text>

          <InputFieldWithLabel
            keyboardType="numeric"
            value={amount}
            placeholder="0000"
            onChangeText={setAmount}
            label="Amount to send"
            currency="₦"
          />

          <TransactionDetailsCard data={['Rem308427', 'Unpaid', 'N 50']} />

          <NameInput
            value={description}
            placeholder="Add description (Optional)"
            type="nil"
            onChangeText={setDescription}
          />
        </>
      )}

      <PrimaryButton
        gradient
        text={buttonText}
        handlePress={handleButtonClick}
      />

      <View className="h-7" />
    </>
  );

  /** 2️⃣ Camera scanner flow */
  const renderScanner = () => (
    <QrScanner
      onScan={data => {
        const parsed = JSON.parse(data);
        setUserDetails(parsed);
        setAccountConfirmed(true);
      }}
    />
  );

  /** 3️⃣ QR Upload flow */
  const renderUploadBox = () => (
    <>
      <Pressable
        onPress={openFilePicker}
        style={{ alignItems: 'center', width: '100%' }}
      >
        {/* If an image/PDF has been uploaded */}
        {uploadedFile ? (
          uploadedFile.type === types.pdf ? (
            <View style={{ height: 280, justifyContent: 'center' }}>
              <Text style={{ fontSize: 16, textAlign: 'center' }}>
                PDF Uploaded
              </Text>
              <Text numberOfLines={1} style={{ color: '#555', marginTop: 5 }}>
                {uploadedFile?.name}
              </Text>
            </View>
          ) : (
            <Image
              source={{ uri: uploadedFile?.uri }}
              style={{ width: '100%', height: 280, borderRadius: 20 }}
              resizeMode="contain"
            />
          )
        ) : (
          <>
            <Svg height="280" width="100%">
              <Rect
                x="0"
                y="0"
                width="100%"
                height="280"
                stroke="black"
                strokeWidth="1"
                strokeDasharray="20,10"
                fill="white"
                rx="40"
              />
            </Svg>

            <View style={styles.innerBox}>
              <SvgXml xml={addCircleSvg} />
              <View className="h-7" />
              <Text style={styles.text}>Click here to upload QR code</Text>
              <View className="h-2" />
              <Text style={styles.subText}>
                Only PDF, JPG & PNG are accepted
              </Text>
            </View>
          </>
        )}
      </Pressable>

      {/* Continue CTA after upload */}
      {uploadedFile && !isPayment && (
        <View>
          <Text style={{ fontSize: 16, marginBottom: 10, textAlign: 'center' }}>
            This seems not to be a Remus code. You can only send money to Remus
            wallet.
          </Text>
          <View className="h-7" />

          <PrimaryButton
            gradient
            text="Scan Remus code"
            handlePress={() => setAccountConfirmed(true)}
          />
        </View>
      )}
      {uploadedFile && isPayment && (
        <View>
          <View style={styles.accountConfirmed}>
            <SvgXml xml={roundTick} />
            <Text style={styles.accoutConfirmedText}>Account confirmed</Text>
          </View>
          <View className="h-7" />

          <Text style={styles.accoutConfirmedName}>
            Ngozi Rachael
          </Text>
          <View className="h-7" />

          <PrimaryButton
            gradient
            text="Confirm beneficiary"
            handlePress={() => setStatusVisible(true)}
          />
        </View>
      )}
    </>
  );

  return (
    <PageWrapper
      title={
        accountConfirmed
          ? undefined
          : isCamera
          ? 'Scan to Pay'
          : uploadedFile
          ? ''
          : 'Upload QR code'
      }
      subtitle={
        isCamera
          ? 'Keep QR code within the frame to scan'
          : uploadedFile
          ? ''
          : 'Upload QR code directly from your device'
      }
      leftContent={<Text className="underline">Need help?</Text>}
    >
      <ScrollView className="p-1" showsVerticalScrollIndicator={false}>
        {accountConfirmed
          ? renderConfirmedDetails()
          : isCamera
          ? renderScanner()
          : renderUploadBox()}

        <StatusBottomSheet
          modalVisible={statusVisible}
          setModalVisible={setStatusVisible}
          status={status ? 'success' : 'failed'}
          statusMessage={status ? 'Success !' : 'Failed !'}
          statusDescription={
            status ? 'Beneficiary is added' : 'Couldn’t process your request'
          }
          afterHide={() => {}}
          setAction={() => setStatusVisible(false)}
        />
      </ScrollView>
    </PageWrapper>
  );
};

export default UploadQrCode;
