import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { FC } from 'react';
import { ScreenNames, ScreenTitles } from 'navigation/constants';
import { renderTitle } from 'navigation/renders';
import { stackHeaderTitleStyle, tabBarHeaderStyle } from 'navigation/styles';
import { HomeScreen } from 'screens';

export type StackType = {
  HomeScreen: undefined;
};

const Stack = createNativeStackNavigator<StackType>();

const HomeStack: FC = () => (
  <Stack.Navigator initialRouteName={ScreenNames.HomeScreen}>
    <Stack.Screen
      name={ScreenNames.HomeScreen}
      component={HomeScreen}
      options={() => ({
        title: ScreenTitles.HomeScreen,
        headerStyle: tabBarHeaderStyle,
        headerTitleAlign: 'left',
        headerTitleStyle: stackHeaderTitleStyle,
        headerTitle: (props) => renderTitle(props),
      })}
    />
  </Stack.Navigator>
);

export default HomeStack;
