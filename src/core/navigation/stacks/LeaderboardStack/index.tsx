import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { FC } from 'react';
import { ScreenNames, ScreenTitles } from 'navigation/constants';
import { renderTitle } from 'navigation/renders';
import { contentStyle, stackHeaderTitleStyle, tabBarHeaderStyle } from 'navigation/styles';
import { LeaderboardScreen } from 'screens';

export type StackType = {
  LeaderboardScreen: undefined;
};

const Stack = createNativeStackNavigator<StackType>();

const LeaderboardStack: FC = () => (
  <Stack.Navigator initialRouteName={ScreenNames.LeaderboardScreen}>
    <Stack.Screen
      name={ScreenNames.LeaderboardScreen}
      component={LeaderboardScreen}
      options={() => ({
        contentStyle: contentStyle,
        title: ScreenTitles.LeaderboardScreen,
        headerStyle: tabBarHeaderStyle,
        headerTitleAlign: 'left',
        headerTitleStyle: stackHeaderTitleStyle,
        headerTitle: (props) => renderTitle(props),
      })}
    />
  </Stack.Navigator>
);

export default LeaderboardStack;
