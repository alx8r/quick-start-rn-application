import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useColorScheme } from 'react-native';
import { screenTitles, ScreenTitlesEnum } from 'navigation/constants';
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

  const { t } = useTranslation();

  return (
    <Stack.Navigator initialRouteName={ScreenTitlesEnum.AccountScreen}>
      <Stack.Screen
        name={ScreenTitlesEnum.AccountScreen}
        component={AccountScreen}
        options={() => ({
          contentStyle: contentStyle(ColorSchemeType),
          title: screenTitles(t).accountScreen,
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
