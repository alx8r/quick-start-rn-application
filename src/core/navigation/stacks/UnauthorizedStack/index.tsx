import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { FC } from 'react';
import { ScreenTitlesEnum } from 'navigation/constants';
import { SignInScreen } from 'screens';

export type StackType = {
  SignInScreen: undefined;
  SignUpScreen: undefined;
  ForgotPasswordScreen: undefined;
};

const Stack = createNativeStackNavigator<StackType>();

const UnauthorizedStack: FC = () => (
  <Stack.Navigator initialRouteName={ScreenTitlesEnum.SignInScreen}>
    <Stack.Screen
      name={ScreenTitlesEnum.SignInScreen}
      component={SignInScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

export default UnauthorizedStack;
