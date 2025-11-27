import PageWrapper from '@shared/components/page-wrapper';
import React from 'react';
import { View } from 'react-native';
import Text from '@shared/components/text-component';
import ProfileOption from '@shared/components/profile-option';
import ToggleWithLabel from '@shared/components/toggle-with-label';
import { SvgXml } from 'react-native-svg';
import { chevronArrowRight } from '@assets/svgs/SvgConstants.ts';
import styles from './styles';

const PaymentPinSettingsScreen = ({ navigation }) => {
  const handleChangePin = () => {
    navigation.navigate('PinSetScreen', { type: 'change' });
  };

  const handleForgotPin = () => {
    navigation.navigate('VerifyOtpApp', { type: 'forgot' });
  };

  const handleFingerprintToggle = (value: boolean) => {
    console.log('Pay with Fingerprint:', value);
  };

  return (
    <PageWrapper title="Payment PIN Settings">
      <View>
        {/* Password Section */}
        <Text style={styles.sectionTitle}>Password</Text>
        <View style={styles.section}>
          <ProfileOption
            label="Change Payment PIN"
            rightIcon={<SvgXml xml={chevronArrowRight} />}
            onPress={handleChangePin}
          />
          <ProfileOption
            label="Forgot Payment PIN"
            rightIcon={<SvgXml xml={chevronArrowRight} />}
            onPress={handleForgotPin}
          />
        </View>

        {/* Biometric Payment Section */}
        <Text style={styles.sectionTitle}>Biometric Payment</Text>
        <View style={styles.section}>
          <ToggleWithLabel
            label="Pay with Fingerprint"
            value={true}
            onToggle={handleFingerprintToggle}
          />
        </View>
      </View>
    </PageWrapper>
  );
};

export default PaymentPinSettingsScreen;
