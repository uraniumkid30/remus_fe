import PageWrapper from '@shared/components/page-wrapper';
import React from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import styles from './styles';
import { ContactUsImage1 } from '@assets/images';
import { SvgXml } from 'react-native-svg';
import SecondaryButton from '@shared/components/secondary-button';
import { chatWithUs, globalRemus, mail, remusAgent } from '@assets/svgs/SvgConstants';

const contactUsDetails = [
  { id: '1', icon: globalRemus, label: 'remus.ng' },
  { id: '2', icon: mail, label: 'customerservice@remus.ng' },
  { id: '3', icon: remusAgent, label: 'Remus agents near you' },
];

const ContactUsScreen= ({navigation}) => {

  return (
    <PageWrapper
      title={'Contact Us'}
      showBackArrow={true}
      subtitle="We want to hear from you">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image source={ContactUsImage1} style={styles.imageSize} />
        </View>
        <View className='h-8'></View>
        <View style={styles.secondSection}>
          <Text style={styles.label}>Reach Us on by the following means:</Text>
          <View style={styles.container}>
            {contactUsDetails.map((item, index) => (
              <View key={item?.id} style={styles.row}>
                <View style={styles.secondRow}>
                  <SvgXml xml={item?.icon} />
                  <Text style={styles.label}>{item?.label}</Text>
                </View>
              </View>
            ))}
          </View>
          <SecondaryButton
            text="Chat with Us"
            width='fit'
            textStyles={{ fontWeight: '400' }}
            icon={chatWithUs}
            handlePress={() => navigation.navigate('ChatScreen')}
          />
          <View className='h-40' />
        </View>
      </ScrollView>
    </PageWrapper>
  );
};

export default ContactUsScreen;
