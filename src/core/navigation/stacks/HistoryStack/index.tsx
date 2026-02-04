import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useColorScheme } from 'react-native';
import { screenTitles, ScreenTitlesEnum } from 'navigation/constants';
import { renderTitle } from 'navigation/renders';
import { contentStyle, stackHeaderTitleStyle, tabBarHeaderStyle } from 'navigation/styles';
import { HistoryScreen } from 'screens';
import { getColorSchemeType } from 'styles/globals';

export type StackType = {
  HistoryScreen: undefined;
};

const Stack = createNativeStackNavigator<StackType>();

const HistoryStack: FC = () => {
  const colorScheme = useColorScheme();
  const ColorSchemeType = getColorSchemeType(colorScheme);

  const { t } = useTranslation();

  return (
    <Stack.Navigator initialRouteName={ScreenTitlesEnum.HistoryScreen}>
      <Stack.Screen
        name={ScreenTitlesEnum.HistoryScreen}
        component={HistoryScreen}
        options={() => ({
          contentStyle: contentStyle(ColorSchemeType),
          title: screenTitles(t).historyScreen,
          headerStyle: tabBarHeaderStyle(ColorSchemeType),
          headerTitleAlign: 'left',
          headerTitleStyle: stackHeaderTitleStyle(ColorSchemeType),
          headerTitle: (props) => renderTitle(props, ColorSchemeType),
        })}
      />
    </Stack.Navigator>
  );
};

export default HistoryStack;
