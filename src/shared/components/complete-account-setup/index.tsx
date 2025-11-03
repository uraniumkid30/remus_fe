import React from 'react';
import styles from './styles.ts';
import {Image, ImageBackground, Text, View} from 'react-native';
import {groupShape, handPhone} from '@assets/images/index.ts';
import PrimaryButton from '@shared/components/primary-button';
import {useNavigation} from '@react-navigation/native';

const CompleteAccountSetup = ({}) => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <ImageBackground
        source={groupShape}
        style={styles.backgroundImage}
        resizeMode="contain"
        imageStyle={styles.backgroundImageStyle}>
        <View style={styles.content}>
          <View style={styles.textContainer}>
            <Text style={styles.title}>Complete setting up your account !</Text>
            <PrimaryButton
              isFull={false}
              gradient={true}
              text="Complete"
              handlePress={() =>
                navigation.navigate('CompleteRegistrationScreen')
              }
            />
          </View>

          <Image source={handPhone} style={styles.sideImage} />
        </View>
      </ImageBackground>
    </View>
  );
};

export default CompleteAccountSetup;
