import React, {useState} from 'react';
import styles from './styles';
import AuthPages from '@features/auth/components/auth-pages';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {View} from 'react-native';
import ProfileImage from '@shared/components/profile-image';
import Dropdown from '@shared/components/dropdown';
import {SvgXml} from 'react-native-svg';
import {
  dateofBirth,
  dollarIcon,
  employmentStatus,
  gender,
  relationshipStatus,
} from '@assets/svgs/SvgConstants';
import DateField from '@shared/components/date-of-birth';
import PrimaryButton from '@shared/components/primary-button';
import StatusBottomSheet from '@shared/components/status-bottom-sheet';

const TellUsAllAboutYourself = () => {
  const [date, setDate] = useState('');
  const [statusVisible, setStatusVisible] = useState(false);
  const [status, setStatus] = useState('success');

  const genderOptions = [
    {label: 'Female', value: 'female'},
    {label: 'Male', value: 'male'},
    {label: 'Prefer not to say', value: 'prefer_not_say'},
  ];
  const salaryOptions = [
    {label: 'Below $20,000', value: '<20000'},
    {label: '$20,000 - $50,000', value: '20000-50000'},
    {label: '$50,000 - $100,000', value: '50000-100000'},
    {label: 'Above $100,000', value: '>100000'},
  ];

  const relationshipStatusOptions = [
    {label: 'Single', value: 'single'},
    {label: 'Married', value: 'married'},
    {label: 'Divorced', value: 'divorced'},
    {label: 'Widowed', value: 'widowed'},
  ];

  const employmentStatusOptions = [
    {label: 'Employed', value: 'employed'},
    {label: 'Unemployed', value: 'unemployed'},
    {label: 'Self-employed', value: 'self_employed'},
    {label: 'Student', value: 'student'},
    {label: 'Retired', value: 'retired'},
  ];
  const [selectedGender, setSelectedGender] = useState<{
    label: string;
    value: string;
  }>({
    label: 'Gender',
    value: '',
  });
  const [selectedSalary, setSelectedSalary] = useState({
    label: 'Estimate salary in a year?',
    value: '',
  });
  const [selectedRelationship, setSelectedRelationship] = useState({
    label: 'Relationship status',
    value: '',
  });
  const [selectedEmployment, setSelectedEmployment] = useState({
    label: 'Employment status',
    value: '',
  });

  const handleGenderSelect = (option: {label: string; value: string}) => {
    setSelectedGender(option);
    console.log('Selected Gender:', option);
  };
  const handleSalarySelect = (option: {label: string; value: string}) => {
    setSelectedSalary(option);
    console.log('Selected Salary:', option);
  };

  const handleRelationshipSelect = (option: {label: string; value: string}) => {
    setSelectedRelationship(option);
    console.log('Selected Relationship Status:', option);
  };

  const handleEmploymentSelect = (option: {label: string; value: string}) => {
    setSelectedEmployment(option);
    console.log('Selected Employment Status:', option);
  };

  return (
    <AuthPages type="kyc">
      <KeyboardAwareScrollView
        className="w-full px-5 pb-7 font-[Lato] -mt-12"
        contentContainerStyle={{flexGrow: 1}}
        keyboardShouldPersistTaps="handled">
        <ProfileImage showCamera={false}  borderColor='#FFFFFF' borderWidth={8}/>

        <View className={'h-5'} />

        <View style={styles.dropdownSection}>
          <Dropdown
            icons={<SvgXml xml={gender} />}
            onOptionSelect={handleGenderSelect}
            options={genderOptions}
            selectedOption={selectedGender}
          />
          <DateField
            selectedDate={date}
            onDateSelect={setDate}
            icon={<SvgXml xml={dateofBirth} />}
          />

          <Dropdown
            icons={<SvgXml xml={dollarIcon} />}
            onOptionSelect={handleSalarySelect}
            options={salaryOptions}
            selectedOption={selectedSalary}
          />

          <Dropdown
            icons={<SvgXml xml={relationshipStatus} />}
            onOptionSelect={handleRelationshipSelect}
            options={relationshipStatusOptions}
            selectedOption={selectedRelationship}
          />

          <Dropdown
            icons={<SvgXml xml={employmentStatus} />}
            onOptionSelect={handleEmploymentSelect}
            options={employmentStatusOptions}
            selectedOption={selectedEmployment}
          />
        </View>
        <PrimaryButton
          gradient={true}
          handlePress={() => {
            setStatusVisible(true);
          }}
          text="Save"
        />

        <StatusBottomSheet
          modalVisible={statusVisible}
          setModalVisible={setStatusVisible}
          status={status}
          statusMessage={status === 'success' ? 'Saved !' : 'Failed !'}
          statusDescription={
            status === 'success' ? '' : 'Couldn’t process your request'
          }
          afterHide={() => {}}
          setAction={() => {
            setStatusVisible(false);
          }}
        />
      </KeyboardAwareScrollView>
    </AuthPages>
  );
};

export default TellUsAllAboutYourself;
