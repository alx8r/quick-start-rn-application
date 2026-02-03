import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { FC } from 'react';
import { ScreenNames, ScreenTitles } from 'navigation/constants';
import { renderTitle } from 'navigation/renders';
import { contentStyle, stackHeaderTitleStyle, tabBarHeaderStyle } from 'navigation/styles';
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
        contentStyle: contentStyle,
        title: ScreenTitles.AccountScreen,
        headerTitleAlign: 'left',
        headerStyle: tabBarHeaderStyle,
        headerTitleStyle: stackHeaderTitleStyle,
        headerTitle: (props) => renderTitle(props),
      })}
    />
  </Stack.Navigator>
);

export default AccountStack;
