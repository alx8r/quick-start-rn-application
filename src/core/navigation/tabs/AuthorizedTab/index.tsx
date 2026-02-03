import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigatorScreenParams } from '@react-navigation/native';
import React, { FC } from 'react';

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
import globalsStyles from 'styles/globals';
export type TabType = {
  PlayTab: NavigatorScreenParams<PlayStackType>;
  HistoryTab: NavigatorScreenParams<HistoryStackType>;
  LeaderboardTab: NavigatorScreenParams<LeaderboardStackType>;
  AccountTab: NavigatorScreenParams<AccountStackType>;
};

const Tab = createBottomTabNavigator<TabType>();

const defaultTabbarOptions = {
  tabBarInactiveTintColor: globalsStyles.colors.darkGray,
  tabBarActiveTintColor: globalsStyles.colors.white,
  tabBarLabelStyle: tabBarLabelStyle,
};

const AuthorizedTab: FC = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarStyle: tabBarStyle,
      headerShown: false,
      headerStyle: tabBarHeaderStyle,
      tabBarShowLabel: true,
      tabBarItemStyle: tabBarItemStyle,
      tabBarIcon: ({ focused }) => renderTabIcons(route.name as TabNames, focused),
      tabBarButton: (props) => renderTabButton(props),
    })}
  >
    <Tab.Screen
      name={TabNames.PlayTab}
      component={PlayStack}
      options={{
        ...defaultTabbarOptions,
        tabBarLabel: ScreenTitles.PlayScreen,
      }}
    />
    <Tab.Screen
      name={TabNames.HistoryTab}
      component={HistoryStack}
      options={{
        ...defaultTabbarOptions,
        tabBarLabel: ScreenTitles.HistoryScreen,
      }}
    />
    <Tab.Screen
      name={TabNames.LeaderboardTab}
      component={LeaderboardStack}
      options={{
        ...defaultTabbarOptions,
        tabBarLabel: ScreenTitles.LeaderboardScreen,
      }}
    />
    <Tab.Screen
      name={TabNames.AccountTab}
      component={AccountStack}
      options={{
        ...defaultTabbarOptions,
        tabBarLabel: ScreenTitles.AccountScreen,
      }}
    />
  </Tab.Navigator>
);

export default AuthorizedTab;
