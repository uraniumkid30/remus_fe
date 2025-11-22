import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import styles from './styles';
import Text from '@shared/components/text-component';
import PageWrapper from '@shared/components/page-wrapper';
import Svg, { Rect, SvgXml } from 'react-native-svg';
import { palette } from '@styles/palette.ts';
import { addCircleSvg } from '@assets/svgs/SvgConstants.ts';
import QrScanResultComponent from '@shared/components/qr-scan-result-component';
import PrimaryButton from '@shared/components/primary-button';
import StatusBottomSheet from '@shared/components/status-bottom-sheet';
import InputFieldWithLabel from '@shared/components/input-field-with-label';
import TransactionDetailsCard from '@shared/components/transaction-detais-card';
import NameInput from '@shared/components/name-input';
import { useAppDispatch } from '@shared/state/store.ts';
import QrScanner from '@shared/components/qr-scanner';
import { setVerifiedActionMethod } from '@features/payment/paymentSlices/onPaymentVerify.ts';

const UploadQrCode = ({ navigation, route }) => {
  const isPayment = route?.params?.isPayment;
  const isCamera = route?.params?.isCamera;
  const existingDetails = route?.params?.details;
  console.log('existingDetails: ', existingDetails);
  const [accountConfirmed, setAccountConfirmed] = useState<boolean>(
    !!existingDetails,
  );
  const [status, setStatus] = useState<boolean>(true);
  const [userDetails, setUserDetails] = useState(existingDetails || {});
  const [amount, setAmount] = useState(existingDetails?.amount || '');
  const [statusVisible, setStatusVisible] = useState<boolean>(false);
  const [description, setDescription] = useState<string>('');

  const dispatch = useAppDispatch();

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

  const buttonText = useMemo(() => {
    let text = '';

    if (status) {
      if (isPayment) {
        text = 'Confirm payment';
      } else {
        text = 'Confirm Beneficiary';
      }
    } else {
      if (isPayment) {
        text = 'Scan Remus code';
      } else {
        text = 'Retry';
      }
    }

    return text;
  }, [isPayment, status]);

  useEffect(() => {
    if (userDetails && Object.keys(userDetails).length > 0) {
      console.log('====================================');
      console.log('User Details:', userDetails);
      console.log('====================================');
    }
  }, [userDetails])


  return (
    <PageWrapper
      title={accountConfirmed ? undefined : isCamera ? "Scan to Pay" : 'Upload QR code'}
      subtitle={isCamera ? 'Keep QR code within the frame to scan' : 'Upload QR code directly from your device'}
      leftContent={<Text className={'underline'}>Need help?</Text>}>
      <ScrollView className={'p-1'} showsVerticalScrollIndicator={false}>
        {accountConfirmed ? (
          <>
            <QrScanResultComponent
              status={status}
              name={`${userDetails?.first_name} ${userDetails?.last_name}`}
              image={userDetails?.image}
            />
            <View className={isPayment && status ? 'h-3' : 'h-6'} />
            {isPayment && status && (
              <>
                <Text className={'text-center mb-3'}>
                  Complete form to proceed
                </Text>
                <InputFieldWithLabel
                  keyboardType={'numeric'}
                  value={amount}
                  placeholder={'0000'}
                  onChangeText={setAmount}
                  label={'Amount to send'}
                  currency="₦"
                />
                <TransactionDetailsCard
                  data={['Rem308427', 'Unpaid', 'N 50']}
                />
                <NameInput
                  value={description}
                  placeholder={'Add description (Optional)'}
                  type={'nil'}
                  onChangeText={setDescription}
                />
              </>
            )}
            <PrimaryButton
              gradient={true}
              text={buttonText}
              handlePress={handleButtonClick}
            />
            <View className={'h-7'} />
          </>
        ) : isCamera ? (
          <QrScanner
            onScan={(data) => {
              console.log('QR Code scanned:', data);
              setUserDetails(JSON.parse(data));
              // Process the scanned QR code data here
              // For example: setAccountConfirmed(true) or navigate with the data
              setAccountConfirmed(true);
            }}
          />
        ) : (
          <Pressable
            onPress={() => setAccountConfirmed(true)}
            className={''}
            style={{ alignItems: 'center', flex: 1 }}>
            <Svg height="280" width="100%">
              <Rect
                x="0"
                y="0"
                width="100%"
                height="280"
                stroke="black"
                strokeWidth="1"
                strokeDasharray="20,10" // Dash: 20px long, 10px gap
                fill={palette.white}
                rx="40" // Optional: Rounded corners
              />
            </Svg>

            <View style={styles.innerBox}>
              <SvgXml xml={addCircleSvg} />
              <View className={'h-7'} />
              <Text style={styles.text}>Click here to upload QR code</Text>
              <View className={'h-2'} />
              <Text style={styles.subText}>
                Only PDF JPG & PNG are accepted
              </Text>
            </View>
          </Pressable>
        )}
        <StatusBottomSheet
          modalVisible={statusVisible}
          setModalVisible={setStatusVisible}
          status={status ? 'success' : 'failed'}
          statusMessage={status ? 'Success !' : 'Failed !'}
          statusDescription={
            status ? 'Beneficiary is added' : 'Couldn’t process your request'
          }
          afterHide={() => { }}
          setAction={() => {
            setStatusVisible(false);
          }}
        />
      </ScrollView>
    </PageWrapper>
  );
};

export default UploadQrCode;
