import React, {useState} from 'react';
import AuthPages from '../components/auth-pages';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import PasswordInput from '@shared/components/password-input';
import {Text, View} from 'react-native';
import Button from '@shared/components/button';
import CheckBox from '@react-native-community/checkbox';
import styles from './styles';

const CreatePasskeyScreen = ({navigation}) => {
  const [isChecked, setChecked] = useState(false);
  const [key, setKey] = useState('');
  const [confirmKey, setConfirmKey] = useState('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const values = {
    key,
    confirmKey,
    isChecked,
  };

  const reset = () => {
    setKey('');
    setConfirmKey('');
    setChecked(false);
  };

  const handleSIgnUp = () => {
    console.log('Signed up', values);
    // setStatusVisible(true);
    reset();

    navigation.navigate('SignIn');

    setIsLoading(false);
  };

  return (
    <AuthPages type="createPasskey">
      <KeyboardAwareScrollView
        className="w-full px-5 pt-7 pb-7 font-[Lato]"
        contentContainerStyle={{flexGrow: 1}}
        keyboardShouldPersistTaps="handled">
        <PasswordInput
          onChangeText={setKey}
          value={key}
          placeholder="create passkey"
          maxLength={4}
        />
        <PasswordInput
          onChangeText={setConfirmKey}
          value={confirmKey}
          placeholder="re-enter passkey"
          maxLength={4}
        />

        <View className="flex-row items-center mb-7">
          <CheckBox
            tintColors={{true: '#1077FF', false: '#9D9D9D'}}
            value={isChecked}
            onValueChange={setChecked}
            // style={{marginRight: 8}}
          />
          <Text
            lineBreakMode="middle"
            numberOfLines={3}
            style={{color: '#9D9D9D', fontFamily: 'Lato'}}>
            I agree to the{' '}
            <Text style={{color: '#1077FF'}}>Term of Service</Text> and{' '}
            <Text style={{color: '#1077FF'}}>Privacy Policy</Text>
          </Text>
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

export default CreatePasskeyScreen;
