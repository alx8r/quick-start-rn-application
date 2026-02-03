import { NavigationContainer } from '@react-navigation/native';
import React, { FC } from 'react';
import { ErrorPopUp } from 'modules';
import { AuthorizedTab } from 'navigation/tabs';
import { useAppDispatch, useAppSelector } from 'store';
import { globalSlice } from 'store/global';
import { UnauthorizedStack } from './stacks';

const Navigation: FC = () => {
  const dispatch = useAppDispatch();
  const { resetAlerGlobalState } = globalSlice.actions;

  const { alert, user } = useAppSelector((state) => state.globalReducer);

  const errorPopUpOnSwipeComplete = () => {
    dispatch(resetAlerGlobalState());
  };

  return (
    <NavigationContainer>
      {user ? <AuthorizedTab /> : <UnauthorizedStack />}
      <ErrorPopUp
        visible={alert.visible}
        message={alert.message}
        onSwipeComplete={errorPopUpOnSwipeComplete}
      />
    </NavigationContainer>
  );
};

export default Navigation;
