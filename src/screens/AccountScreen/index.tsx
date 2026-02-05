import i18next from 'i18next';
import React, { useEffect } from 'react';
import { Appearance } from 'react-native';
import { useAppDispatch, useAppSelector } from 'store';
import { globalSlice } from 'store/global';
import { ColorSchemeTypeEnum } from 'styles/globals';
import AccountLayout from './layout';

const AccountScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { settings } = useAppSelector((state) => state.globalReducer);
  const {
    resetUserGlobalState,
    setupLanguageGlobalState,
    setupColorThemeGlobalState,
    resetSettingsGlobalState,
  } = globalSlice.actions;

  const onLogoutPress = (): void => {
    dispatch(resetUserGlobalState());
  };

  const onLanguageSelect = (value: string | number | object): void => {
    dispatch(setupLanguageGlobalState(value.toString()));
    i18next.changeLanguage(value.toString());
  };

  const onColorThemeSelect = (value: string | number | object): void => {
    dispatch(setupColorThemeGlobalState(value as ColorSchemeTypeEnum));
    Appearance.setColorScheme(value as ColorSchemeTypeEnum);
  };

  useEffect(() => {
    if (!settings) {
      dispatch(resetSettingsGlobalState());
    }
  }, [settings]);

  return (
    <AccountLayout
      selectedLanguage={settings?.language} // TODO: Remove "?"
      selectedColorTheme={settings?.colorTheme} // TODO: Remove "?"
      onLogoutPress={onLogoutPress}
      onLanguageSelect={onLanguageSelect}
      onColorThemeSelect={onColorThemeSelect}
    />
  );
};

export default AccountScreen;
