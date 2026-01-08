import { NavigationContainer } from '@react-navigation/native';
import React, { FC } from 'react';
import { AuthorizedTab } from 'navigation/tabs';
// import { useAppDispatch, useAppSelector } from 'store';
// import { ErrorPopUp } from 'modules';
// import { globalSlice } from 'store/global';
import { UnauthorizedStack } from './stacks';

const Navigation: FC = () => {
  // const dispatch = useAppDispatch();
  // const { resetAlerGlobalState } = globalSlice.actions;

  // const { alert } = useAppSelector((state) => state.globalReducer);
  // const { user } = useAppSelector((store) => store.globalReducer);

  // const errorPopUpOnSwipeComplete = () => {
  //   dispatch(resetAlerGlobalState());
  // };

  const user = null;

  return (
    <NavigationContainer>
      {!user ? <AuthorizedTab /> : <UnauthorizedStack />}
      {/* <ErrorPopUp
        visible={alert.visible}
        message={alert.message}
        onSwipeComplete={errorPopUpOnSwipeComplete}
      /> */}
    </NavigationContainer>
  );
};

export default Navigation;
