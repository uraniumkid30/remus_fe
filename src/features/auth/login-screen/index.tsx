import React from 'react';
import styles from './styles';
import {Text, View} from 'react-native';
import {login} from '@features/auth/slices/authSlice.ts';
import {useAppDispatch} from '../../../shared/state/store.ts';

const LoginScreen = () => {

  const dispatch = useAppDispatch();
  const handleLogin = () => {
    console.log("Got here in login");
    dispatch(login({
      user: {
        name: 'James Iboris',
      },
      accessToken: 'bjscdjbunjndsn8hu3n8chn8ccn83u892u9i2j3nd8n2d d2ii88jjjnd',
    }));
  };

  return (
    <View style={styles.container}>
      <Text onPress={() => handleLogin()} style={styles.text}>
        Hellooooo, this is login
      </Text>
    </View>
  );
};

export default LoginScreen;
