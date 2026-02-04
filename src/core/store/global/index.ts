import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { defaultLanguage } from 'localization';
import { ISetupAlertGlobalStateDto, IUpdateUserGlobalStateDto } from './dtos';
import { IState } from './types';

const initialState: IState = {
  user: undefined,
  settings: {
    language: defaultLanguage.value,
  },
  alert: {
    visible: false,
    message: undefined,
  },
};

export const globalSlice = createSlice({
  name: 'globalSlice',
  initialState,
  reducers: {
    updateUserGlobalState(state: IState, action: PayloadAction<IUpdateUserGlobalStateDto>) {
      state.user = action.payload;
    },
    resetUserGlobalState(state: IState) {
      state.user = initialState.user;
      state.settings = initialState.settings;
      state.alert = initialState.alert;
    },
    setupAlertGlobalState(state: IState, action: PayloadAction<ISetupAlertGlobalStateDto>) {
      state.alert = action.payload;
    },
    resetAlerGlobalState(state: IState) {
      state.alert = initialState.alert;
    },
    setupLanguageGlobalState(state: IState, action: PayloadAction<string>) {
      state.settings.language = action.payload;
    },
    resetSettingsGlobalState(state: IState) {
      state.settings = initialState.settings;
    },
  },
});

export default globalSlice.reducer;
