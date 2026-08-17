import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Image, Platform, Pressable, ScrollView, View } from 'react-native';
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
import { beneficiaryService, mapBeneficiary } from '@services/beneficiaryService';
import { addBeneficiary } from '@features/home/slices/beneficiarySlice';
import {
  DocumentPickerResponse,
  keepLocalCopy,
  pick,
  types,
} from '@react-native-documents/picker';
import BarcodeScanning from '@react-native-ml-kit/barcode-scanning';

const UploadQrCode = ({ navigation, route }) => {
  const dispatch = useAppDispatch();

  const isPayment = route?.params?.isPayment;
  const isCamera = route?.params?.isCamera;
  const existingDetails = route?.params?.details;

  // Paying a saved beneficiary that carries a QR code: we run the same enquiry
  // the live scanner does, using the beneficiary's code.
  const beneficiaryCode = isPayment ? existingDetails?.code : undefined;
  const hasBeneficiaryCode = !!beneficiaryCode;

  const [walletId, setWalletId] = useState<string>(
    beneficiaryCode || existingDetails?.wallet_id || '',
  );
  const [userDetails, setUserDetails] = useState<QrEnquiryResponse | null>(null);
  const [accountConfirmed, setAccountConfirmed] = useState(!!existingDetails);
  const [enquiryLoading, setEnquiryLoading] = useState(hasBeneficiaryCode);
  // When we have a code we must wait for the enquiry to confirm success.
  const [enquirySuccess, setEnquirySuccess] = useState(
    !!existingDetails && !hasBeneficiaryCode,
  );
  const [amount, setAmount] = useState(existingDetails?.amount || '');
  const [description, setDescription] = useState('');
  const [uploadedFile, setUploadedFile] = useState<DocumentPickerResponse | null>(null);
  const [successVisible, setSuccessVisible] = useState(false);
  const [isSubmitLoading, setIsSubmitLoading] = useState(false);
  const [errorVisible, setErrorVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const recipientName = useMemo(() => {
    if (userDetails) {
      const {first_name, last_name, email, phone_no} = userDetails.user;
      const fullName = `${first_name ?? ''} ${last_name ?? ''}`.trim();
      return fullName || email || phone_no || '';
    }
    // Coming from a saved beneficiary (no enquiry performed).
    return existingDetails?.name || '';
  }, [userDetails, existingDetails]);

  const transactionCardData = useMemo(() => {
    const tx = userDetails?.transaction_id;
    return [tx?.reference ?? '—', tx?.status ?? '—', '—'];
  }, [userDetails]);

  const buttonText = useMemo(() => {
    if (isSubmitLoading) return 'Processing...';
    if (isPayment) return 'Confirm payment';
    return 'Confirm Beneficiary';
  }, [isPayment, isSubmitLoading]);

  const lookupWallet = async (id: string) => {
    setEnquiryLoading(true);
    setAccountConfirmed(true);
    try {
      const res = await walletService.qrEnquiry({
        code: id,
        enquiry_type: isPayment ? 'transaction' : 'beneficiary',
      });
      setUserDetails(res.data);
      setEnquirySuccess(true);
    } catch {
      setUserDetails(null);
      setEnquirySuccess(false);
    } finally {
      setEnquiryLoading(false);
    }
  };

  // Paying a beneficiary by their saved QR code: kick off the enquiry on mount
  // so it lands on the same confirmation/payment flow as a scanned code.
  useEffect(() => {
    if (hasBeneficiaryCode && beneficiaryCode) {
      lookupWallet(beneficiaryCode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openFilePicker = async () => {
    try {
      const result = await pick({ allowMultiSelection: false, type: [types.images] });
      const file = result[0];
      setUploadedFile(file);
      // Decode straight away so the upload flow behaves like the live scanner:
      // pick -> read the QR -> look up the wallet automatically.
      handleDecodeUploadedQr(file);
    } catch (err) {
      console.log('Picker error:', err);
    }
  };

  const handleDecodeUploadedQr = async (file = uploadedFile) => {
    if (!file) { return; }
    try {
      setIsSubmitLoading(true);

      // The picker returns a content:// (Android) or security-scoped file://
      // (iOS) URI that ML Kit's native image loader can't reliably open.
      // Copy it into the app's cache first so we scan a stable local file.
      let scanUri = file.uri;
      try {
        const [copy] = await keepLocalCopy({
          files: [
            {
              uri: file.uri,
              fileName: file.name ?? `qr-${Date.now()}.jpg`,
            },
          ],
          destination: 'cachesDirectory',
        });
        if (copy.status === 'success') {
          scanUri = copy.localUri;
        }
      } catch (copyErr) {
        console.log('keepLocalCopy error:', copyErr);
      }

      // iOS loads the image via [NSURL URLWithString:], which needs a file://
      // scheme and percent-encoded path; bare paths/spaces silently return nil.
      if (Platform.OS === 'ios') {
        if (!scanUri.startsWith('file://')) {
          scanUri = `file://${scanUri}`;
        }
        scanUri = encodeURI(scanUri);
      }

      console.log('Scanning QR from:', scanUri);
      const barcodes = await BarcodeScanning.scan(scanUri);
      console.log('Barcodes found:', barcodes);

      if (!barcodes.length || !barcodes[0].value) {
        setErrorMessage('No QR code found in this image');
        setErrorVisible(true);
        return;
      }
      const scannedId = barcodes[0].value;
      setWalletId(scannedId);
      lookupWallet(scannedId);
    } catch (err) {
      console.log('QR decode error:', err);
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
        setVerifiedActionMethod(async (pin: string) => {
          try {
            setIsSubmitLoading(true);
            let transaction;
            if (existingDetails && !hasBeneficiaryCode) {
              // Legacy beneficiary without a QR code: fall back to a direct
              // wallet-to-wallet transfer.
              const {data} = await walletService.transfer({
                amount,
                receiver_wallet_id:
                  existingDetails.receiver_wallet_id ?? existingDetails.wallet_id,
              });
              transaction = data;
            } else {
              // Paying a scanned/uploaded QR code, or a beneficiary by their
              // saved code — both go through the enquiry + qrPayment flow.
              const {data} = await walletService.qrPayment({
                amount,
                code: walletId,
                transaction_id: userDetails?.transaction_id?.id,
                transaction_pin: pin,
              });
              transaction = data;
            }
            navigation.navigate('PendingWithdrawalScreen', {
              isPayment: true,
              transaction,
              recipientName,
              description,
              amount,
            });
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
        const {data} = await beneficiaryService.addBeneficiary({ code: walletId });
        dispatch(addBeneficiary(mapBeneficiary(data)));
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
        {enquirySuccess && isPayment && (
          <>
            <View className="h-6" />
            <Text className="text-center mb-3">Complete form to proceed</Text>
            <InputFieldWithLabel
              keyboardType="numeric"
              value={amount}
              placeholder="0000"
              onChangeText={setAmount}
              label="Amount to send"
              currency="₦"
            />
            <TransactionDetailsCard data={transactionCardData} />
            <NameInput
              value={description}
              placeholder="Add description (Optional)"
              type="nil"
              onChangeText={setDescription}
            />
          </>
        )}

        <View className="flex-1" />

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
            {isSubmitLoading ? (
              <ActivityIndicator size="small" color="#0099FF" />
            ) : (
              <SvgXml xml={roundTick} />
            )}
            <Text style={styles.accoutConfirmedText}>
              {isSubmitLoading ? 'Reading QR code…' : 'Image uploaded'}
            </Text>
          </View>
          <View className="h-7" />
          <PrimaryButton
            gradient
            text={isSubmitLoading ? 'Reading QR...' : 'Scan QR code'}
            handlePress={() => handleDecodeUploadedQr()}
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
        <>
          {accountConfirmed && !enquiryLoading && (
            <View className="-mt-8">
              <QrScanResultComponent
                status={enquirySuccess}
                name={recipientName || undefined}
                image={userDetails?.qr.qr_image}
              />
            </View>
          )}
          <ScrollView
            className="flex-1 p-1"
            contentContainerStyle={{flexGrow: 1}}
            showsVerticalScrollIndicator={false}>
            {accountConfirmed
              ? renderConfirmedDetails()
              : isCamera
              ? renderScanner()
              : renderUploadBox()}
          </ScrollView>
        </>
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
