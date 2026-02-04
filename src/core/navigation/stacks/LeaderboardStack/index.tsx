import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { FC } from 'react';
import { useColorScheme } from 'react-native';
import { ScreenNames, ScreenTitles } from 'navigation/constants';
import { renderTitle } from 'navigation/renders';
import { contentStyle, stackHeaderTitleStyle, tabBarHeaderStyle } from 'navigation/styles';
import { LeaderboardScreen } from 'screens';
import { getColorSchemeType } from 'styles/globals';

export type StackType = {
  LeaderboardScreen: undefined;
};

const Stack = createNativeStackNavigator<StackType>();

const LeaderboardStack: FC = () => {
  const colorScheme = useColorScheme();
  const ColorSchemeType = getColorSchemeType(colorScheme);

  return (
    <Stack.Navigator initialRouteName={ScreenNames.LeaderboardScreen}>
      <Stack.Screen
        name={ScreenNames.LeaderboardScreen}
        component={LeaderboardScreen}
        options={() => ({
          contentStyle: contentStyle(ColorSchemeType),
          title: ScreenTitles.LeaderboardScreen,
          headerStyle: tabBarHeaderStyle(ColorSchemeType),
          headerTitleAlign: 'left',
          headerTitleStyle: stackHeaderTitleStyle(ColorSchemeType),
          headerTitle: (props) => renderTitle(props, ColorSchemeType),
        })}
      />
    </Stack.Navigator>
  );
};
export default LeaderboardStack;
