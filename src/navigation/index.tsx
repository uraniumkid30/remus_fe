import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { AuthScreens } from './AuthStack';
import { AppScreens } from './AppStack';
import FlashMessage from 'react-native-flash-message';
import { RootState, useAppSelector } from '@shared/state/store.ts';

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  const isLoggedIn = useAppSelector<boolean>(
    (state: RootState) => state.auth.isLoggedIn,
  );
  const hasDoneOnboarding = useAppSelector<boolean>(
    (state: RootState) => state.appState.hasDoneOnboarding,
  );

  const authInitialRoute = hasDoneOnboarding ? 'SignIn' : 'OnboardingScreens';

  return (
    <>
      <NavigationContainer>
        <Stack.Navigator
          key={isLoggedIn ? 'app' : authInitialRoute}
          initialRouteName={isLoggedIn ? undefined : authInitialRoute}
          screenOptions={{
            animation: 'slide_from_right',
            animationDuration: 10,
            contentStyle: {backgroundColor: 'white'},
            animationTypeForReplace: 'push',
            headerShown: false,
          }}
        >
          {isLoggedIn
            ? AppScreens?.map(({name, component, options}) => (
                <Stack.Screen
                  key={name}
                  name={name}
                  component={component}
                  options={options}
                />
              ))
            : AuthScreens?.map(({name, component, options}) => (
                <Stack.Screen
                  key={name}
                  name={name}
                  component={component}
                  options={options}
                />
              ))}
        </Stack.Navigator>
      </NavigationContainer>
      <FlashMessage duration={6000} />
    </>
  );
};

export default RootNavigator;
