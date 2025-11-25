import { chevronArrowRight, languageIcon, passKeyIcon } from '@assets/svgs/SvgConstants';
import PageWrapper from '@shared/components/page-wrapper';
import ProfileOption from '@shared/components/profile-option';
import React from 'react';
import { Text, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import styles from './styles';
import ToggleWithLabel from '@shared/components/toggle-with-label';
import { NotificationSvg } from '@features/home/HomeSvgs';


const SettingsScreen = ({ navigation }) => {

  return (
    <PageWrapper title="Settings">
      <View style={styles.shadowStyle} className={'mt-4 p-4 rounded-xl'}>
        <ProfileOption
          leftIcon={<SvgXml xml={languageIcon} />}
          label={'Language'}
          rightIcon={<Text className="text-accent text-md font-bold">
            English
          </Text>}
          onPress={() => navigation.navigate('EditLanguageScreen')}
        />
        <ToggleWithLabel
          label="Notification Sound"
          leftIcon={<NotificationSvg />}
          value={false}
          onToggle={(isEnabled) => console.log('Toggle:', isEnabled)}
        />
        <ProfileOption
          leftIcon={<SvgXml xml={passKeyIcon} />}
          label={'Sign In  Settings'}
          rightIcon={<SvgXml xml={chevronArrowRight} />}
          onPress={() => navigation.navigate('SignInSettingsScreen')}
        />
        <ProfileOption
          leftIcon={<SvgXml xml={passKeyIcon} />}
          label={'Payment Settings'}
          rightIcon={<SvgXml xml={chevronArrowRight} />}
          onPress={() => navigation.navigate('PaymentPinSettingsScreen')}
        />
      </View>
    </PageWrapper>
  )
};

export default SettingsScreen;
