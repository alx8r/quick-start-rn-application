import React, { JSX } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import Navigation from 'navigation';
import { AppStore, PersistorStore, setupPersistor, setupStore } from 'store';

const store: AppStore = setupStore();
const persistor: PersistorStore = setupPersistor(store);

const App = (): JSX.Element => (
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <SafeAreaProvider>
        <Navigation />
      </SafeAreaProvider>
    </PersistGate>
  </Provider>
);

export default App;
