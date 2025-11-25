import { selectIDIcon } from '@assets/svgs/SvgConstants';
import Dropdown from '@shared/components/dropdown';
import PageWrapper from '@shared/components/page-wrapper';
import PhoneInput from '@shared/components/phone-input';
import PrimaryButton from '@shared/components/primary-button';
import UploadIDCard from '@shared/components/upload-id';
import { palette } from '@styles/palette';
import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

const UpgradeTierScreen = ({ navigation }) => {
  const [selectedID, setSelectedID] = useState({
    label: 'Select ID type',
    value: '',
  });
  const [idCardNumber, setIdCardNumber] = useState('');

  const idOptions = [
    { label: 'National Identity Card', value: 'nin' },
    { label: 'International passport', value: 'international_passport' },
    { label: 'Voter’s card', value: 'self_employed' },
    { label: 'Driver’s license', value: 'driver’s_license' },
  ];
  const handleSelectID = (option: { label: string; value: string }) => {
    setSelectedID(option);
    console.log('Selected Employment Status:', option);
  };
  return (
    <PageWrapper title={'Upgrade to Tier 2'}>
      <ScrollView>
        <View style={{flex: 1, marginBottom: 20}}>
          <Dropdown
            icons={<SvgXml xml={selectIDIcon} />}
            onOptionSelect={handleSelectID}
            options={idOptions}
            selectedOption={selectedID}
          />
          <View
            style={{
              backgroundColor: '#EEF7FD80',
              paddingHorizontal: 15,
              paddingVertical: 15,
              borderColor: '#20A20014',
              borderWidth: 1,
              borderRadius: 10,
              marginBottom: 30,
            }}
          >
            <Text style={{ color: palette.text, fontSize: 16, lineHeight: 24 }}>
              Valid ID type can either be NIN, International passport, Voter’s
              card or Driver’s license. Student ID is only valid for Tier 1
              account.
            </Text>
          </View>
          <PhoneInput
            onChangeText={setIdCardNumber}
            value={idCardNumber}
            placeholder="Enter ID card number"
            type={'account'}
          />

          <UploadIDCard />
        </View>

        <PrimaryButton
          gradient={true}
          text={'Upgrade'}
          handlePress={() => {
            navigation.navigate('UpgradeTierScreen');
          }}
        />
      </ScrollView>
    </PageWrapper>
  );
};
export default UpgradeTierScreen;
