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
import { tabBarHeaderStyle, tabBarItemStyle } from 'navigation/styles';
import globalsStyles from 'styles/globals';
export type TabType = {
  PlayTab: NavigatorScreenParams<PlayStackType>;
  HistoryTab: NavigatorScreenParams<HistoryStackType>;
  LeaderboardTab: NavigatorScreenParams<LeaderboardStackType>;
  AccountTab: NavigatorScreenParams<AccountStackType>;
};

const Tab = createBottomTabNavigator<TabType>();

const AuthorizedTab: FC = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarStyle: tabBarHeaderStyle,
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
        tabBarLabel: ScreenTitles.PlayScreen,
        tabBarInactiveTintColor: globalsStyles.colors.darkGray,
        tabBarActiveTintColor: globalsStyles.colors.white,
      }}
    />
    <Tab.Screen
      name={TabNames.HistoryTab}
      component={HistoryStack}
      options={{
        tabBarLabel: ScreenTitles.HistoryScreen,
        tabBarInactiveTintColor: globalsStyles.colors.darkGray,
        tabBarActiveTintColor: globalsStyles.colors.white,
      }}
    />
    <Tab.Screen
      name={TabNames.LeaderboardTab}
      component={LeaderboardStack}
      options={{
        tabBarLabel: ScreenTitles.LeaderboardScreen,
        tabBarInactiveTintColor: globalsStyles.colors.darkGray,
        tabBarActiveTintColor: globalsStyles.colors.white,
      }}
    />
    <Tab.Screen
      name={TabNames.AccountTab}
      component={AccountStack}
      options={{
        tabBarLabel: ScreenTitles.AccountScreen,
        tabBarInactiveTintColor: globalsStyles.colors.darkGray,
        tabBarActiveTintColor: globalsStyles.colors.white,
      }}
    />
  </Tab.Navigator>
);

export default AuthorizedTab;
