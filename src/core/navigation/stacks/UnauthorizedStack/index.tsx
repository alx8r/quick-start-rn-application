import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { FC } from 'react';
import { ScreenNames } from 'navigation/constants';
import { HomeScreen } from 'screens';

export type StackType = {
  SignInScreen: undefined;
  SignUpScreen: undefined;
  ForgotPasswordScreen: undefined;
};

const Stack = createNativeStackNavigator<StackType>();


// TODO: This is not implemented yet, using HomeScreen as a placeholder
const UnauthorizedStack: FC = () => (
  <Stack.Navigator initialRouteName={ScreenNames.SignInScreen}>
    <Stack.Screen
      name={ScreenNames.SignInScreen}
      component={HomeScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

export default UnauthorizedStack;
