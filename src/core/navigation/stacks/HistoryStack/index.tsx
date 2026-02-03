import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { FC } from 'react';
import { ScreenNames, ScreenTitles } from 'navigation/constants';
import { renderTitle } from 'navigation/renders';
import { contentStyle, stackHeaderTitleStyle, tabBarHeaderStyle } from 'navigation/styles';
import { HistoryScreen } from 'screens';

export type StackType = {
  HistoryScreen: undefined;
};

const Stack = createNativeStackNavigator<StackType>();

const HistoryStack: FC = () => (
  <Stack.Navigator initialRouteName={ScreenNames.HistoryScreen}>
    <Stack.Screen
      name={ScreenNames.HistoryScreen}
      component={HistoryScreen}
      options={() => ({
        contentStyle: contentStyle,
        title: ScreenTitles.HistoryScreen,
        headerStyle: tabBarHeaderStyle,
        headerTitleAlign: 'left',
        headerTitleStyle: stackHeaderTitleStyle,
        headerTitle: (props) => renderTitle(props),
      })}
    />
  </Stack.Navigator>
);

export default HistoryStack;
