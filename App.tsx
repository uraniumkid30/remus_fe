
import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import 'react-native-devsettings/withAsyncStorage';
// import NetworkConnectivity from '@components/connectivity/NetworkConnectivity.tsx';
import { View } from 'react-native';
import store, { persistor } from './src/shared/state/store';
import RootNavigator from '@navigation/index.tsx';

const App = () => {
  return (
    <>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <View style={{ flex: 1 }}>
            <RootNavigator />
            {/*<NetworkConnectivity />*/}
          </View>
        </PersistGate>
      </Provider>
    </>
  );
};

export default App;
