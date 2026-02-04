import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { FC } from 'react';
import { useColorScheme } from 'react-native';
import { ScreenNames, ScreenTitles } from 'navigation/constants';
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

  return (
    <Stack.Navigator initialRouteName={ScreenNames.HistoryScreen}>
      <Stack.Screen
        name={ScreenNames.HistoryScreen}
        component={HistoryScreen}
        options={() => ({
          contentStyle: contentStyle(ColorSchemeType),
          title: ScreenTitles.HistoryScreen,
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
