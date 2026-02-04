import React, { JSX, useEffect } from 'react';
import { Appearance } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import Navigation from 'navigation';
import { AppStore, PersistorStore, setupPersistor, setupStore, useAppSelector } from 'store';
import { ColorSchemeTypeEnum } from 'styles/globals';

const store: AppStore = setupStore();
const persistor: PersistorStore = setupPersistor(store);

const AppContent = () => {
  const { settings } = useAppSelector((state) => state.globalReducer);

  useEffect(() => {
    Appearance.setColorScheme(settings.colorTheme as ColorSchemeTypeEnum);
  }, [settings.colorTheme]);

  return (
    <SafeAreaProvider>
      <Navigation />
    </SafeAreaProvider>
  );
};

const App = (): JSX.Element => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AppContent />
      </PersistGate>
    </Provider>
  );
};

export default App;
