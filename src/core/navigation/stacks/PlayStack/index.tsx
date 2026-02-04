import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { FC } from 'react';
import { useColorScheme } from 'react-native';
import { ScreenNames, ScreenTitles } from 'navigation/constants';
import { renderTitle } from 'navigation/renders';
import { contentStyle, stackHeaderTitleStyle, tabBarHeaderStyle } from 'navigation/styles';
import { PlayScreen } from 'screens';
import { getColorSchemeType } from 'styles/globals';

export type StackType = {
  PlayScreen: undefined;
};

const Stack = createNativeStackNavigator<StackType>();

const HomeStack: FC = () => {
  const colorScheme = useColorScheme();
  const ColorSchemeType = getColorSchemeType(colorScheme);

  return (
    <Stack.Navigator initialRouteName={ScreenNames.PlayScreen}>
      <Stack.Screen
        name={ScreenNames.PlayScreen}
        component={PlayScreen}
        options={() => ({
          contentStyle: contentStyle(ColorSchemeType),
          title: ScreenTitles.PlayScreen,
          headerStyle: tabBarHeaderStyle(ColorSchemeType),
          headerTitleAlign: 'left',
          headerTitleStyle: stackHeaderTitleStyle(ColorSchemeType),
          headerTitle: (props) => renderTitle(props, ColorSchemeType),
        })}
      />
    </Stack.Navigator>
  );
};

export default HomeStack;
