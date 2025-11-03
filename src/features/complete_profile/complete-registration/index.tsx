import PageWrapper from '@shared/components/page-wrapper';
import React from 'react';
import {
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
} from 'react-native';
import styles from './styles.ts';
import {BlueCardBg, PinkCardBg, YellowCardBg} from '@assets/images';
import {palette} from '@styles/palette.ts';
import {useNavigation} from '@react-navigation/native';

const Card = ({title, description, image, textColor, screenName}) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity onPress={() => navigation.navigate(screenName)}>
      <ImageBackground
        source={image}
        style={styles.card}
        imageStyle={styles.cardImage}>
        <Text style={[styles.cardTitle, {color: textColor}]}>{title}</Text>
        <Text style={styles.cardDescription}>{description}</Text>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const CompleteRegistrationScreen = () => {
  return (
    <PageWrapper title={'Tobi, Complete your registration'}>
      <ScrollView contentContainerStyle={styles.cardContainer} showsVerticalScrollIndicator={false}>
        <Card
          title="Add a withdrawal account"
          description="Your funds will be sent here when you request for withdrawal on Remus"
          image={BlueCardBg}
          textColor={palette.completeRegBlue}
          screenName={'AddWithdrawalAccount'}        />

        <Card
          title="Link debit card"
          description="You would be able to fund your wallet directly from your card when you link it to your Remus account"
          image={PinkCardBg}
          textColor={palette.completeRegWine}
          screenName={'AddNewCard'}        />

        <Card
          title="Tell Us more about yourself"
          description="Information you share with Us will help Us serve you better"
          image={YellowCardBg}
          textColor={palette.completeRegBrown}
          screenName={'TellUsAllAboutYourself'}        />
      </ScrollView>
    </PageWrapper>
  );
};

export default CompleteRegistrationScreen;
