import PageWrapper from '@shared/components/page-wrapper';
import React, {useEffect} from 'react';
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
import {useAppDispatch, useAppSelector} from '@shared/state/store.ts';
import {authService} from '@services/authService';
import {setProfile} from '@features/profile/slices/profileSlice.ts';
import {setTier} from '@features/profile/slices/tierSlice.ts';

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
  const dispatch = useAppDispatch();
  const firstName = useAppSelector(state => state.profile.data?.first_name);
  const title = firstName
    ? `${firstName}, Complete your registration`
    : 'Complete your registration';

  useEffect(() => {
    if (firstName) {
      return;
    }
    authService
      .getProfile()
      .then(res => {
        const {user, current_tier, next_tier} = res.data;
        dispatch(
          setProfile({
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
            phone_number: user.phone_no,
            qr_image: user.qr?.qr_image,
            profile_picture: user.profile.profile_picture,
            date_of_birth: user.profile.date_of_birth,
            show_dob_public: user.profile.show_dob_public,
            customer_id: user.profile.customer_id,
          }),
        );
        dispatch(setTier({current_tier, next_tier}));
      })
      .catch(() => {});
  }, [dispatch, firstName]);

  return (
    <PageWrapper title={title}>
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
