import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigatorScreenParams } from '@react-navigation/native';
import React, { FC } from 'react';

import { useColorScheme } from 'react-native';
import { ScreenTitles, TabNames } from 'navigation/constants';
import { renderTabButton, renderTabIcons } from 'navigation/renders';
import {
  AccountStack,
  PlayStack,
  PlayStackType,
  AccountStackType,
  HistoryStack,
  HistoryStackType,
  LeaderboardStack,
  LeaderboardStackType,
} from 'navigation/stacks';
import {
  tabBarHeaderStyle,
  tabBarItemStyle,
  tabBarLabelStyle,
  tabBarStyle,
} from 'navigation/styles';
import globalStyles, { ColorSchemeType, getColorSchemeType } from 'styles/globals';

export type TabType = {
  PlayTab: NavigatorScreenParams<PlayStackType>;
  HistoryTab: NavigatorScreenParams<HistoryStackType>;
  LeaderboardTab: NavigatorScreenParams<LeaderboardStackType>;
  AccountTab: NavigatorScreenParams<AccountStackType>;
};

const Tab = createBottomTabNavigator<TabType>();

const defaultTabbarOptions = (ColorSchemeType: ColorSchemeType) => ({
  tabBarInactiveTintColor: globalStyles(ColorSchemeType).colors.secondaryTabBarIcon,
  tabBarActiveTintColor: globalStyles(ColorSchemeType).colors.primaryTabBarIcon,
  tabBarLabelStyle: tabBarLabelStyle(ColorSchemeType),
});

const AuthorizedTab: FC = () => {
  const colorScheme = useColorScheme();
  const ColorSchemeType = getColorSchemeType(colorScheme);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarStyle: tabBarStyle(ColorSchemeType),
        headerShown: false,
        headerStyle: tabBarHeaderStyle(ColorSchemeType),
        tabBarShowLabel: true,
        tabBarItemStyle: tabBarItemStyle,
        tabBarIcon: ({ focused }) =>
          renderTabIcons(route.name as TabNames, focused, ColorSchemeType),
        tabBarButton: (props) => renderTabButton(props),
      })}
    >
      <Tab.Screen
        name={TabNames.PlayTab}
        component={PlayStack}
        options={{
          ...defaultTabbarOptions(ColorSchemeType),
          tabBarLabel: ScreenTitles.PlayScreen,
        }}
      />
      <Tab.Screen
        name={TabNames.HistoryTab}
        component={HistoryStack}
        options={{
          ...defaultTabbarOptions(ColorSchemeType),
          tabBarLabel: ScreenTitles.HistoryScreen,
        }}
      />
      <Tab.Screen
        name={TabNames.LeaderboardTab}
        component={LeaderboardStack}
        options={{
          ...defaultTabbarOptions(ColorSchemeType),
          tabBarLabel: ScreenTitles.LeaderboardScreen,
        }}
      />
      <Tab.Screen
        name={TabNames.AccountTab}
        component={AccountStack}
        options={{
          ...defaultTabbarOptions(ColorSchemeType),
          tabBarLabel: ScreenTitles.AccountScreen,
        }}
      />
    </Tab.Navigator>
  );
};

export default AuthorizedTab;
