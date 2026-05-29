import {dateofBirth, gender, locatioIcon} from '@assets/svgs/SvgConstants';
import InputField from '@shared/components/input-field';
import NameInput from '@shared/components/name-input';
import PageWrapper from '@shared/components/page-wrapper';
import PhoneInput from '@shared/components/phone-input';
import PrimaryButton from '@shared/components/primary-button';
import ProfileImage from '@shared/components/profile-image';
import DateField from '@shared/components/date-of-birth';
import Dropdown from '@shared/components/dropdown';
import React, {useState} from 'react';
import {ScrollView, Text, View} from 'react-native';
import {SvgXml} from 'react-native-svg';
import styles from './styles';
import {useAppDispatch, useAppSelector} from '@shared/state/store.ts';
import {authService} from '@services/authService';
import {setProfile} from '@features/profile/slices/profileSlice';
import StatusBottomSheet from '@shared/components/status-bottom-sheet';

const GENDER_OPTIONS = [
  {label: 'Male', value: 'male'},
  {label: 'Female', value: 'female'},
  {label: 'Other', value: 'other'},
];

const toDisplayDate = (isoDate: string | null | undefined): string => {
  if (!isoDate) {return '';}
  const d = new Date(isoDate + 'T00:00:00');
  return isNaN(d.getTime())
    ? ''
    : d.toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'});
};

const EditProileScreen = ({navigation}) => {
  const dispatch = useAppDispatch();
  const profileData = useAppSelector(state => state.profile.data);

  const [firstName, setFirstName] = useState(profileData?.first_name || '');
  const [lastName, setLastName] = useState(profileData?.last_name || '');
  const [email, setEmail] = useState(profileData?.email || '');
  const [dob, setDob] = useState(profileData?.date_of_birth || '');
  const [selectedGender, setSelectedGender] = useState<{label: string; value: string}>(
    profileData?.gender
      ? {label: profileData.gender.charAt(0).toUpperCase() + profileData.gender.slice(1), value: profileData.gender}
      : {label: 'Select gender', value: ''},
  );
  const [address, setAddress] = useState(profileData?.address || '');
  const [isLoading, setIsLoading] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);
  const [errorVisible, setErrorVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSave = async () => {
    try {
      setIsLoading(true);
      await authService.updateProfile({
        user: {
          first_name: firstName,
          last_name: lastName,
          email,
          date_of_birth: dob || undefined,
          gender: selectedGender.value || undefined,
          address: address || undefined,
        },
      });
      dispatch(setProfile({
        first_name: firstName,
        last_name: lastName,
        email,
        date_of_birth: dob || null,
        gender: selectedGender.value || undefined,
        address: address || undefined,
      }));
      setSuccessVisible(true);
    } catch (error: any) {
      setErrorMessage(error.message);
      setErrorVisible(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <PageWrapper
        title={'Edit profile'}
        subtitle="Update your profile information"
      >
        <ScrollView className={'-mt-10'}>
          <View style={{flex: 1, marginBottom: 10}}>
            <ProfileImage showCamera={false} />
            <View>
              <NameInput
                onChangeText={setFirstName}
                value={firstName}
                placeholder="First name"
                type={'name'}
                isEditable={true}
              />
              <NameInput
                onChangeText={setLastName}
                value={lastName}
                placeholder="Last name"
                type={'name'}
                isEditable={true}
              />
              <PhoneInput
                onChangeText={() => {}}
                value={profileData?.phone_number || ''}
                placeholder="Phone number"
                type="phone"
                isEditable={false}
              />
              <InputField
                keyboardType="email-address"
                Icon={<SvgXml xml={locatioIcon} />}
                value={email}
                placeholder="Email address"
                onChangeText={setEmail}
                isPassword={false}
                isEditable={true}
              />
              <InputField
                keyboardType="ascii-capable"
                Icon={<SvgXml xml={locatioIcon} />}
                value={address}
                placeholder="Address"
                onChangeText={setAddress}
                isPassword={false}
                isEditable={true}
              />
              <DateField
                selectedDate={toDisplayDate(dob)}
                onDateSelect={setDob}
                icon={<SvgXml xml={dateofBirth} />}
              />
              <Dropdown
                options={GENDER_OPTIONS}
                selectedOption={selectedGender}
                onOptionSelect={setSelectedGender}
                icons={<SvgXml xml={gender} />}
              />
            </View>
          </View>
          <PrimaryButton
            gradient={true}
            text={isLoading ? 'Saving...' : 'Save'}
            handlePress={handleSave}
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

      <StatusBottomSheet
        modalVisible={successVisible}
        setModalVisible={setSuccessVisible}
        status="success"
        statusMessage="Profile Updated"
        statusDescription="Your profile has been updated successfully"
        setAction={() => setSuccessVisible(false)}
        afterHide={() => navigation.goBack()}
      />
      <StatusBottomSheet
        modalVisible={errorVisible}
        setModalVisible={setErrorVisible}
        status="failed"
        statusMessage="Update Failed"
        statusDescription={errorMessage}
        setAction={() => setErrorVisible(false)}
      />
    </>
  );
};
export default EditProileScreen;
