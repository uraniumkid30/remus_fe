import PageWrapper from '@shared/components/page-wrapper';
import PrimaryButton from '@shared/components/primary-button';
import RadioList from '@shared/components/radio-list';
import React from 'react';
import { View } from 'react-native';

const EditLanguageScreen = ({navigation}) => {
  const languageOptions = [
    {label: 'English', value: 'en'},
    {label: 'Pidgin English', value: 'pidgin'},
    {label: 'Yoruba', value: 'yo'},
    {label: 'Igbo', value: 'ig'},
    {label: 'Hausa', value: 'ha'},
    {label: 'Arabic', value: 'ar'},
  ];

  const handleLanguageChange = (value: string) => {
    console.log('Selected language:', value);
  };

  const handleSave = () => {
    console.log('Language saved');
    navigation.navigate('SettingsScreen');
  }

  return (
    <PageWrapper title="Edit Language" subtitle="Select your preferred language">
      <View className='flex-1 justify-between pb-8'>
        <RadioList
          options={languageOptions}
          defaultValue="en"
          onSelectionChange={handleLanguageChange}
        />
        <PrimaryButton
          gradient={true}
          text={'Save'}
          handlePress={handleSave}
        />
      </View>
    </PageWrapper>
  );
};

export default EditLanguageScreen;
