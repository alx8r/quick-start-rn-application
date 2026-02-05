import { useNetInfo } from '@react-native-community/netinfo';
import i18next from 'i18next';
import React, { JSX, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Appearance } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import Navigation from 'navigation';
import {
  AppStore,
  PersistorStore,
  setupPersistor,
  setupStore,
  useAppDispatch,
  useAppSelector,
} from 'store';
import { globalSlice } from 'store/global';
import { SetupAlertGlobalStateDto } from 'store/global/dtos';
import { ColorSchemeTypeEnum } from 'styles/globals';

const store: AppStore = setupStore();
const persistor: PersistorStore = setupPersistor(store);

const AppContent = () => {
  const dispatch = useAppDispatch();
  const { settings } = useAppSelector((state) => state.globalReducer);

  const { setupAlertGlobalState } = globalSlice.actions;

  const { t } = useTranslation();
  const { isConnected } = useNetInfo();

  useEffect(() => {
    i18next.changeLanguage(settings.language);
    Appearance.setColorScheme(settings.colorTheme as ColorSchemeTypeEnum);
  }, [settings]);

  useEffect(() => {
    if (!isConnected && isConnected !== null) {
      const message = t('system.noInternetConnection');

      const globalAlertStateData = new SetupAlertGlobalStateDto(true, message);

      dispatch(setupAlertGlobalState(globalAlertStateData.toSerializable()));
    }
  }, [isConnected]);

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
