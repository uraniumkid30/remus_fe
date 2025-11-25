import { dateofBirth, gender, locatioIcon } from '@assets/svgs/SvgConstants';
import InputField from '@shared/components/input-field';
import NameInput from '@shared/components/name-input';
import PageWrapper from '@shared/components/page-wrapper';
import PhoneInput from '@shared/components/phone-input';
import PrimaryButton from '@shared/components/primary-button';
import ProfileImage from '@shared/components/profile-image';
import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import styles from './styles';

const EditProileScreen = ({ navigation }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  return (
    <PageWrapper
      title={'Edit profile'}
      subtitle="Edit your address if you have moved to a new
location"
    >
      <ScrollView className={'-mt-10'}>
        <View style={{ flex: 1, marginBottom: 10 }}>
          <ProfileImage showCamera={false} />
          <View>
            <NameInput
              onChangeText={setFirstName}
              value={firstName}
              placeholder="First name"
              type={'name'}
              isEditable={false}
            />
            <NameInput
              onChangeText={setLastName}
              value={lastName}
              placeholder="Last name"
              type={'name'}
              isEditable={false}
            />
            <PhoneInput
              onChangeText={setPhoneNumber}
              value={phoneNumber}
              placeholder="07023456789"
              type="phone"
              isEditable={false}
            />

            <InputField
              keyboardType="ascii-capable"
              Icon={<SvgXml xml={locatioIcon} />}
              value={'Ogudu, Ojota, Lagos'}
              isPassword={false}
              isEditable={false}
            />

            <InputField
              keyboardType="ascii-capable"
              Icon={<SvgXml xml={dateofBirth} />}
              value={'March 2, 1985'}
              isPassword={false}
              isEditable={false}
            />

            <InputField
              keyboardType="ascii-capable"
              Icon={<SvgXml xml={gender} />}
              value={'Female'}
              isPassword={false}
              isEditable={false}
            />
          </View>
        </View>
        <PrimaryButton
          gradient={true}
          text={'Save'}
          handlePress={() => {}}
        />

        <View style={styles.helpChatView}>
          <Text style={styles.helpText}>
            If your details have changed,
            <Text style={styles.chatText}> please contact Us</Text> to update
            them
          </Text>
        </View>
      </ScrollView>
    </PageWrapper>
  );
};
export default EditProileScreen;
