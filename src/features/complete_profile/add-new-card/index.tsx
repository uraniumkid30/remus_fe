import React, {useState} from 'react';
import styles from './styles';
import PageWrapper from '@shared/components/page-wrapper';
import {View} from 'react-native';
import InputField from '@shared/components/input-field';
import {SvgXml} from 'react-native-svg';
import {
  accountProfile,
  cardNumberIcon,
  cvvIcon,
  expiryDateIcon,
  passKeyIcon,
} from '@assets/svgs/SvgConstants';
import PrimaryButton from '@shared/components/primary-button';
import StatusBottomSheet from '@shared/components/status-bottom-sheet';

const AddNewCard = ({navigation}) => {
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCVV] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [passKey, setPassKey] = useState('');
  const [statusVisible, setStatusVisible] = useState(false);
  const [status, setStatus] = useState('success');
  const values = {
    card_number: cardNumber,
    expiry_date: expiryDate,
    cvv: cvv,
    card_holder: cardHolder,
    pass_key: passKey,
  };

  const reset = () => {
    setCardNumber('');
    setExpiryDate('');
    setCVV('');
    setCardHolder('');
    setPassKey('');
  };
  const handleAddCard = () => {
    setStatusVisible(true);
  };

  const handleSuccessAction = () => {
    setStatusVisible(false);
    navigation.navigate('CardScreen', {
      cardNumber: cardNumber,
      holderName: cardHolder,
      expiry: expiryDate,
      cvv: cvv,
      title: 'Debit Cards',
    });
    reset();
  };
  return (
    <PageWrapper title="Add New Card" subtitle="Enter card information below">
      <View style={styles.container}>
        <InputField
          keyboardType="numeric"
          Icon={<SvgXml xml={cardNumberIcon} />}
          placeholder="Card number"
          value={cardNumber}
          onChangeText={setCardNumber}
          isPassword={false}
        />
        <View style={styles.cardSection}>
          <InputField
            keyboardType="numeric"
            Icon={<SvgXml xml={expiryDateIcon} />}
            placeholder="Expiry date"
            value={expiryDate}
            onChangeText={setExpiryDate}
            isPassword={false}
            containerStyle={styles.inputSize}
          />
          <InputField
            keyboardType="numeric"
            Icon={<SvgXml xml={cvvIcon} />}
            placeholder="CVV"
            value={cvv}
            onChangeText={setCVV}
            isPassword={false}
            containerStyle={styles.inputSize}
          />
        </View>
        <InputField
          keyboardType="numeric"
          Icon={<SvgXml xml={accountProfile} />}
          placeholder="Card holder’s name"
          value={cardHolder}
          onChangeText={setCardHolder}
          isPassword={false}
        />
        <InputField
          keyboardType="numeric"
          Icon={<SvgXml xml={passKeyIcon} />}
          placeholder="Remus Passkey"
          value={passKey}
          onChangeText={setPassKey}
          isPassword={false}
        />
        <View style={styles.button}>
          <PrimaryButton
            gradient={true}
            handlePress={handleAddCard}
            text="Add Card"
          />
        </View>
        <StatusBottomSheet
          modalVisible={statusVisible}
          setModalVisible={setStatusVisible}
          status={status}
          statusMessage={status === 'success' ? 'Success !' : 'Failed !'}
          statusDescription={
            status === 'success'
              ? 'Card details are saved'
              : 'Couldn’t process your request'
          }
          afterHide={() => {}}
          setAction={handleSuccessAction}
        />
      </View>
    </PageWrapper>
  );
};

export default AddNewCard;
