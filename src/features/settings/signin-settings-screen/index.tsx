import React from 'react';
import styles from './styles';
import { View } from 'react-native';
import PageWrapper from '@shared/components/page-wrapper';
import Text from '@shared/components/text-component';
import ProfileOption from '@shared/components/profile-option';
import ToggleWithLabel from '@shared/components/toggle-with-label';
import { SvgXml } from 'react-native-svg';
import { chevronArrowRight } from '@assets/svgs/SvgConstants.ts';

const SigninSettingsScreen = ({ navigation }) => {
  const handleChangePasskey = () => {
    navigation.navigate('VerifyOtpApp', { type: 'passkey' });

    console.log('Change Passkey');
  };

  const handleFingerprintToggle = (value: boolean) => {
    console.log('Sign In with Fingerprint:', value);
  };

  const handleFaceIDToggle = (value: boolean) => {
    console.log('Sign In with FaceID:', value);
  };

  return (
    <PageWrapper title="Sign In Settings">
      <View>
        {/* Passkey Section */}
        <Text style={styles.sectionTitle}>Passkey</Text>
        <View style={styles.section}>
          <ProfileOption
            label="Change Passkey"
            rightIcon={<SvgXml xml={chevronArrowRight} />}
            onPress={handleChangePasskey}
          />
        </View>

        {/* Biometric Login Section */}
        <Text style={styles.sectionTitle}>Biometric Login</Text>
        <View style={styles.section}>
          <ToggleWithLabel
            label="Sign In with Fingerprint"
            value={false}
            onToggle={handleFingerprintToggle}
          />
          <ToggleWithLabel
            label="Sign In with FaceID"
            value={false}
            onToggle={handleFaceIDToggle}
          />
        </View>
      </View>
    </PageWrapper>
  );
};

export default SigninSettingsScreen;
