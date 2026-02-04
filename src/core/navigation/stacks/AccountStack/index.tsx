import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { FC } from 'react';
import { useColorScheme } from 'react-native';
import { ScreenNames, ScreenTitles } from 'navigation/constants';
import { renderTitle } from 'navigation/renders';
import { contentStyle, stackHeaderTitleStyle, tabBarHeaderStyle } from 'navigation/styles';
import { AccountScreen } from 'screens';
import { getColorSchemeType } from 'styles/globals';

export type StackType = {
  AccountScreen: undefined;
};

const Stack = createNativeStackNavigator<StackType>();

const AccountStack: FC = () => {
  const colorScheme = useColorScheme();
  const ColorSchemeType = getColorSchemeType(colorScheme);

  return (
    <Stack.Navigator initialRouteName={ScreenNames.AccountScreen}>
      <Stack.Screen
        name={ScreenNames.AccountScreen}
        component={AccountScreen}
        options={() => ({
          contentStyle: contentStyle(ColorSchemeType),
          title: ScreenTitles.AccountScreen,
          headerTitleAlign: 'left',
          headerStyle: tabBarHeaderStyle(ColorSchemeType),
          headerTitleStyle: stackHeaderTitleStyle(ColorSchemeType),
          headerTitle: (props) => renderTitle(props, ColorSchemeType),
        })}
      />
    </Stack.Navigator>
  );
};

export default AccountStack;
