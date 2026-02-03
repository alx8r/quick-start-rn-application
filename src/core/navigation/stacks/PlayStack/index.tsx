import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { FC } from 'react';
import { ScreenNames, ScreenTitles } from 'navigation/constants';
import { renderTitle } from 'navigation/renders';
import { contentStyle, stackHeaderTitleStyle, tabBarHeaderStyle } from 'navigation/styles';
import { PlayScreen } from 'screens';

export type StackType = {
  PlayScreen: undefined;
};

const Stack = createNativeStackNavigator<StackType>();

const HomeStack: FC = () => (
  <Stack.Navigator initialRouteName={ScreenNames.PlayScreen}>
    <Stack.Screen
      name={ScreenNames.PlayScreen}
      component={PlayScreen}
      options={() => ({
        contentStyle: contentStyle,
        title: ScreenTitles.PlayScreen,
        headerStyle: tabBarHeaderStyle,
        headerTitleAlign: 'left',
        headerTitleStyle: stackHeaderTitleStyle,
        headerTitle: (props) => renderTitle(props),
      })}
    />
  </Stack.Navigator>
);

export default HomeStack;
