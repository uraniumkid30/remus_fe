import {MasterCardBg, VisaCardBg} from '@assets/images';
import {
  cardIcon,
  deleteCard,
  masterCard,
  visaCard,
} from '@assets/svgs/SvgConstants.ts';
import PageWrapper from '@shared/components/page-wrapper';
import React, {useState} from 'react';
import styles from './styles.ts';
import {
  ImageBackground,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {SvgXml} from 'react-native-svg';
import PrimaryButton from '@shared/components/primary-button/index.tsx';
import Modal from 'react-native-modal';

const CardScreen = ({route, navigation}) => {
  const {cardNumber, holderName, expiry, cvv, title, subtitle, context} =
    route.params || {};

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState();

  const formatCardNumber = (cardNumber: string) => {
    if (!cardNumber || cardNumber?.length < 10) return cardNumber; // Handle invalid input

    return `${cardNumber.slice(0, 5)} **** **** ${cardNumber.slice(-5)}`;
  };

  const handleClick = (item) => {
    setSelectedItem(item);
    if (context === 'fundWithCard'){
      navigation.navigate('AddFundPayment', {item: item});
    } else {
      setShowModal(true);
    }
  }

  const CardDetails = [
    {
      cardNumber: '1234 **** **** 7890',
      holderName: 'Tobi Chinedu',
      expiry: '05/12',
      cvv: '***',
      image: VisaCardBg,
      brandLogo: visaCard,
    },
    {
      cardNumber: '1234 **** **** 7891',
      holderName: 'Tobi Chinedu',
      expiry: '05/12',
      cvv: '***',
      image: MasterCardBg,
      brandLogo: masterCard,
    },
  ];

  if (cardNumber && holderName && expiry && cvv) {
    CardDetails.unshift({
      cardNumber: formatCardNumber(cardNumber),
      holderName,
      expiry,
      cvv: '***',
      image: MasterCardBg,
      brandLogo: masterCard,
    });
  }

  const SingleCardItem = ({item}) => {
    return (
      <TouchableOpacity
        onPress={() => handleClick(item)}>
        <ImageBackground
          source={item.image}
          style={styles.card}
          imageStyle={styles.cardImage}>
          <View style={styles.brandLogo}>
            <Text style={styles.cardNumber}>{item.cardNumber}</Text>
            <SvgXml xml={cardIcon} />
          </View>

          <View style={styles.brandLogo}>
            <Text
              style={
                styles.cardDetails
              }>{`${item.holderName} | ${item.expiry} | ${item.cvv}`}</Text>
            <SvgXml xml={item.brandLogo} />
          </View>
        </ImageBackground>
      </TouchableOpacity>
      )
  }

  return (
    <PageWrapper title={title} subtitle={subtitle}>
      <>
        <View style={styles.container}>
          {CardDetails.map((item, index) => (
            <SingleCardItem key={item.cardNumber} item={item} />
          ))}
        </View>
        <View style={styles.button}>
          <PrimaryButton
            gradient={true}
            handlePress={() => {
              navigation.navigate('AddNewCard');
            }}
            text="Add Card"
          />
        </View>

        <Modal
          avoidKeyboard
          isVisible={showModal}
          onBackdropPress={() => setShowModal(false)}
          onModalHide={() => setShowModal(false)}>
          <View style={styles.modalView}>
            <View style={styles.gradientBackground} />
            <View style={styles.action}>
              <View style={styles.deleteIcon}>
                <SvgXml xml={deleteCard} onPress={() => setShowModal(false)} />
              </View>

              <View style={styles.actionText}>
                <Text style={styles.modalTextOne}>About to delete card.</Text>
                <Text style={styles.modalTextTwo}>Continue? </Text>
              </View>
            </View>

            <View style={styles.actionButton}>
              <Pressable
                onPress={() => {
                  setShowModal(false);
                  navigation.navigate('ConfirmCVV');
                }}>
                <Text style={styles.YesText}>Yes</Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  setShowModal(false);
                }}>
                <Text style={styles.NoText}>No</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      </>
    </PageWrapper>
  );
};

export default CardScreen;
