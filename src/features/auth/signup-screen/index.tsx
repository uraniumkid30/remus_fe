import React, {useState} from 'react';
import {Text, View} from 'react-native';
import AuthPages from '@features/auth/components/auth-pages';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import NameInput from '@shared/components/name-input';
import PhoneInput from '@shared/components/phone-input';
import EmailInput from '@shared/components/email-input';
import Button from '@shared/components/button';

const notifications = [
  {type: 'credit', amount: '1,200', time: '10:22 AM', date: '06/10/2023'},
  {type: 'debit', amount: '10,000', time: '10:22 AM', date: '06/10/2023'},
  {type: 'credit', amount: '1,200', time: '10:22 AM', date: '06/10/2023'},
  {type: 'debit', amount: '10,000', time: '10:22 AM', date: '06/10/2023'},
];

const SignupScreen = ({navigation}) => {
  const [isChecked, setChecked] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [search, setSearch] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [statusVisible, setStatusVisible] = useState(false);
  const [status, setStatus] = useState('success');

  const values = {
    firstname: firstName,
    lastname: lastName,
    email,
    password,
    phone_number: phoneNumber,
    // isChecked
  };

  const reset = () => {
    setEmail('');
    setFirstName('');
    setLastName('');
    setPassword('');
    setPhoneNumber('');
    setChecked(false);
  };

  const genderOptions = [
    {label: 'Female', value: 'female'},
    {label: 'Male', value: 'male'},
    {label: 'Prefer not to say', value: 'prefer_not_say'},
  ];
  const [selectedGender, setSelectedGender] = useState<{
    label: string;
    value: string;
  }>({
    label: 'Gender',
    value: '',
  });
  const handleSIgnUp = () => {
    console.log('Signed up', values);
    // setStatusVisible(true);
    reset();
    // navigation.navigate('CompleteRegistrationScreen');
    // navigation.navigate('CardScreen');

    navigation.navigate('VerifyPhoneNumber');

    setIsLoading(false);
  };
  const handleGenderSelect = (option: {label: string; value: string}) => {
    setSelectedGender(option);
    console.log('Selected Gender:', option);
  };

  return (
    <AuthPages type="signUp">
      <KeyboardAwareScrollView
        className="w-full px-5 pt-7 pb-7 font-[Lato]"
        contentContainerStyle={{flexGrow: 1}}
        keyboardShouldPersistTaps="handled">
        <NameInput
          onChangeText={setFirstName}
          value={firstName}
          placeholder="First name"
          type={'name'}

        />
        <NameInput
          onChangeText={setLastName}
          value={lastName}
          placeholder="Last name"
          type={'name'}
        />
        <PhoneInput
          onChangeText={setPhoneNumber}
          value={phoneNumber}
          placeholder="07023456789"
          type='phone'
        />
        <EmailInput
          onChangeText={setEmail}
          value={email}
          placeholder="youremail@example.com (optional)"
        />

        <View className="flex-row items-center mb-7">
          {/*<CheckBox*/}
          {/*  tintColors={{true: '#1077FF', false: '#9D9D9D'}}*/}
          {/*  value={isChecked}*/}
          {/*  onValueChange={setChecked}*/}
          {/*  style={styles.checkbox}*/}
          {/*/>*/}
          {/* <Text
            lineBreakMode="middle"
            numberOfLines={3}
            style={{color: '#9D9D9D', fontFamily: 'Lato'}}>
            I agree to the{' '}
            <Text style={{color: '#1077FF'}}>Term of Service</Text> and{' '}
            <Text style={{color: '#1077FF'}}>Privacy Policy</Text>
          </Text> */}
        </View>

        <Button
          variant={'primary'}
          label={isLoading ? 'Loading...' : 'Sign Up'}
          onPress={handleSIgnUp}
        />

      </KeyboardAwareScrollView>
    </AuthPages>
  );
};

export default SignupScreen;
