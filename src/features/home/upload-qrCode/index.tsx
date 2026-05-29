import React, { useMemo, useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, View } from 'react-native';
import styles from './styles';
import Text from '@shared/components/text-component';
import PageWrapper from '@shared/components/page-wrapper';
import Svg, { Rect, SvgXml } from 'react-native-svg';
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
import { walletService, QrEnquiryResponse } from '@services/walletService';
import { beneficiaryService } from '@services/beneficiaryService';
import {
  DocumentPickerResponse,
  pick,
  types,
} from '@react-native-documents/picker';
import BarcodeScanning from '@react-native-ml-kit/barcode-scanning';

const UploadQrCode = ({ navigation, route }) => {
  const dispatch = useAppDispatch();

  const isPayment = route?.params?.isPayment;
  const isCamera = route?.params?.isCamera;
  const existingDetails = route?.params?.details;

  const [walletId, setWalletId] = useState<string>(existingDetails?.wallet_id || '');
  const [userDetails, setUserDetails] = useState<QrEnquiryResponse | null>(null);
  const [accountConfirmed, setAccountConfirmed] = useState(!!existingDetails);
  const [enquiryLoading, setEnquiryLoading] = useState(false);
  const [enquirySuccess, setEnquirySuccess] = useState(!!existingDetails);
  const [amount, setAmount] = useState(existingDetails?.amount || '');
  const [description, setDescription] = useState('');
  const [uploadedFile, setUploadedFile] = useState<DocumentPickerResponse | null>(null);
  const [successVisible, setSuccessVisible] = useState(false);
  const [isSubmitLoading, setIsSubmitLoading] = useState(false);
  const [errorVisible, setErrorVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const recipientName = userDetails
    ? `${userDetails.user.first_name ?? ''} ${userDetails.user.last_name ?? ''}`.trim()
    : '';

  const buttonText = useMemo(() => {
    if (isSubmitLoading) return 'Processing...';
    if (isPayment) return 'Confirm payment';
    return 'Confirm Beneficiary';
  }, [isPayment, isSubmitLoading]);

  const lookupWallet = async (id: string) => {
    setEnquiryLoading(true);
    setAccountConfirmed(true);
    try {
      const res = await walletService.qrEnquiry({code: id});
      setUserDetails(res.data);
      setEnquirySuccess(true);
    } catch {
      setUserDetails(null);
      setEnquirySuccess(false);
    } finally {
      setEnquiryLoading(false);
    }
  };

  const openFilePicker = async () => {
    try {
      const result = await pick({ allowMultiSelection: false, type: [types.images] });
      setUploadedFile(result[0]);
    } catch (err) {
      console.log('Picker error:', err);
    }
  };

  const handleDecodeUploadedQr = async () => {
    if (!uploadedFile) { return; }
    try {
      setIsSubmitLoading(true);
      const barcodes = await BarcodeScanning.scan(uploadedFile.uri);
      if (!barcodes.length || !barcodes[0].value) {
        setErrorMessage('No QR code found in this image');
        setErrorVisible(true);
        return;
      }
      const scannedId = barcodes[0].value;
      setWalletId(scannedId);
      lookupWallet(scannedId);
    } catch {
      setErrorMessage('Could not read the image. Please try another file.');
      setErrorVisible(true);
    } finally {
      setIsSubmitLoading(false);
    }
  };

  const handleConfirm = async () => {
    if (isPayment) {
      if (!amount) {
        setErrorMessage('Please enter an amount');
        setErrorVisible(true);
        return;
      }
      dispatch(
        setVerifiedActionMethod(async () => {
          try {
            setIsSubmitLoading(true);
            await walletService.qrPayment({ amount, code: walletId });
            navigation.navigate('PendingWithdrawalScreen', { isPayment: true });
          } catch (error: any) {
            setErrorMessage(error.message);
            setErrorVisible(true);
          } finally {
            setIsSubmitLoading(false);
          }
        }),
      );
      navigation.navigate('VerifyOptions');
    } else {
      try {
        setIsSubmitLoading(true);
        await beneficiaryService.addBeneficiary({ code: walletId });
        setSuccessVisible(true);
      } catch (error: any) {
        setErrorMessage(error.message);
        setErrorVisible(true);
      } finally {
        setIsSubmitLoading(false);
      }
    }
  };

  const handleRetry = () => {
    setAccountConfirmed(false);
    setWalletId('');
    setUserDetails(null);
    setEnquirySuccess(false);
  };

  const renderConfirmedDetails = () => {
    if (enquiryLoading) {
      return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: 60 }}>
          <ActivityIndicator size="large" color="#0099FF" />
          <Text style={{ marginTop: 16, color: '#555' }}>Looking up account…</Text>
        </View>
      );
    }

    return (
      <>
        <QrScanResultComponent
          status={enquirySuccess}
          name={recipientName || undefined}
          image={userDetails?.qr.qr_image}
        />

        {enquirySuccess && isPayment && (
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

        {enquirySuccess ? (
          <PrimaryButton gradient text={buttonText} handlePress={handleConfirm} />
        ) : (
          <PrimaryButton gradient text="Try again" handlePress={handleRetry} />
        )}

        <View className="h-7" />
      </>
    );
  };

  const renderScanner = () => (
    <QrScanner
      onScan={data => {
        setWalletId(data);
        lookupWallet(data);
      }}
    />
  );

  const renderUploadBox = () => (
    <>
      <Pressable onPress={openFilePicker} style={{ alignItems: 'center', width: '100%' }}>
        {uploadedFile ? (
          <Image
            source={{ uri: uploadedFile?.uri }}
            style={{ width: '100%', height: 280, borderRadius: 20 }}
            resizeMode="contain"
          />
        ) : (
          <>
            <Svg height="280" width="100%">
              <Rect
                x="0" y="0" width="100%" height="280"
                stroke="black" strokeWidth="1" strokeDasharray="20,10"
                fill="white" rx="40"
              />
            </Svg>
            <View style={styles.innerBox}>
              <SvgXml xml={addCircleSvg} />
              <View className="h-7" />
              <Text style={styles.text}>Click here to upload QR code</Text>
              <View className="h-2" />
              <Text style={styles.subText}>Only JPG & PNG are accepted</Text>
            </View>
          </>
        )}
      </Pressable>

      {uploadedFile && (
        <View>
          <View style={styles.accountConfirmed}>
            <SvgXml xml={roundTick} />
            <Text style={styles.accoutConfirmedText}>Image uploaded</Text>
          </View>
          <View className="h-7" />
          <PrimaryButton
            gradient
            text={isSubmitLoading ? 'Reading QR...' : isPayment ? 'Confirm payment' : 'Confirm Beneficiary'}
            handlePress={handleDecodeUploadedQr}
          />
        </View>
      )}
    </>
  );

  return (
    <>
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
        </ScrollView>
      </PageWrapper>

      <StatusBottomSheet
        modalVisible={successVisible}
        setModalVisible={setSuccessVisible}
        status="success"
        statusMessage="Beneficiary Added"
        statusDescription="Beneficiary has been added successfully."
        setAction={() => setSuccessVisible(false)}
        afterHide={() => navigation.goBack()}
      />

      <StatusBottomSheet
        modalVisible={errorVisible}
        setModalVisible={setErrorVisible}
        status="failed"
        statusMessage={isPayment ? 'Transfer Failed' : 'Failed'}
        statusDescription={errorMessage}
        setAction={() => setErrorVisible(false)}
      />
    </>
  );
};

export default UploadQrCode;
