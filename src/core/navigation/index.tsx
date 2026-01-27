import { NavigationContainer } from '@react-navigation/native';
import React, { FC } from 'react';
import { AuthorizedTab } from 'navigation/tabs';
import { useAppSelector } from 'store';
import { UnauthorizedStack } from './stacks';

const Navigation: FC = () => {
  const { user } = useAppSelector((store) => store.globalReducer);

  return (
    <NavigationContainer>{user ? <AuthorizedTab /> : <UnauthorizedStack />}</NavigationContainer>
  );
};

export default Navigation;
