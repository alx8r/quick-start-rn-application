import i18next from 'i18next';
import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from 'store';
import { globalSlice } from 'store/global';
import AccountLayout from './layout';

const AccountScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { settings } = useAppSelector((state) => state.globalReducer);
  const { resetUserGlobalState, setupLanguageGlobalState, resetSettingsGlobalState } =
    globalSlice.actions;

  const onLogoutPress = (): void => {
    dispatch(resetUserGlobalState());
  };

  const onLanguageSelect = (value: string | number | object): void => {
    dispatch(setupLanguageGlobalState(value.toString()));
    i18next.changeLanguage(value.toString());
  };

  useEffect(() => {
    if (!settings) {
      dispatch(resetSettingsGlobalState());
    }
  }, []);

  return (
    <AccountLayout
      selectedLanguage={settings?.language} // TODO: Remove "?"
      onLogoutPress={onLogoutPress}
      onLanguageSelect={onLanguageSelect}
    />
  );
};

export default AccountScreen;
