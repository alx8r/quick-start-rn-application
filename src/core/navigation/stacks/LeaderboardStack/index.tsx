import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useColorScheme } from 'react-native';
import { screenTitles, ScreenTitlesEnum } from 'navigation/constants';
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

  const { t } = useTranslation();

  return (
    <Stack.Navigator initialRouteName={ScreenTitlesEnum.LeaderboardScreen}>
      <Stack.Screen
        name={ScreenTitlesEnum.LeaderboardScreen}
        component={LeaderboardScreen}
        options={() => ({
          contentStyle: contentStyle(ColorSchemeType),
          title: screenTitles(t).leaderboardScreen,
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
