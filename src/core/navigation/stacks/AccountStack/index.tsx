import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { FC } from 'react';
import { ScreenNames, ScreenTitles } from 'navigation/constants';
import { stackHeaderTitleStyle } from 'navigation/styles';
import { AccountScreen } from 'screens';

export type StackType = {
  AccountScreen: undefined;
};

const Stack = createNativeStackNavigator<StackType>();

const AccountStack: FC = () => (
  <Stack.Navigator initialRouteName={ScreenNames.AccountScreen}>
    <Stack.Screen
      name={ScreenNames.AccountScreen}
      component={AccountScreen}
      options={() => ({
        title: ScreenTitles.AccountScreen,
        headerTitleAlign: 'center',
        headerTitleStyle: stackHeaderTitleStyle,
      })}
    />
  </Stack.Navigator>
);

export default AccountStack;
