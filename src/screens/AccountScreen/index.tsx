import React from 'react';
import { useAppDispatch } from 'store';
import { globalSlice } from 'store/global';
import AccountLayout from './layout';

const AccountScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { resetUserGlobalState } = globalSlice.actions;

  const onLogoutPress = (): void => {
    dispatch(resetUserGlobalState());
  };

  return <AccountLayout onLogoutPress={onLogoutPress} />;
};

export default AccountScreen;
