import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigatorScreenParams } from '@react-navigation/native';
import React, { FC } from 'react';

import { TabNames } from 'navigation/constants';
import { renderTabButton, renderTabIcons } from 'navigation/renders';
import {
  AccountStack,
  HomeStack,
  HomeStackType,
  AccountStackType,
  HistoryStack,
  HistoryStackType,
  LeaderboardStack,
  LeaderboardStackType,
} from 'navigation/stacks';
import { tabBarHeaderStyle, tabBarItemStyle } from 'navigation/styles';
export type TabType = {
  HomeTab: NavigatorScreenParams<HomeStackType>;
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
    <Tab.Screen name={TabNames.HomeTab} component={HomeStack} />
    <Tab.Screen name={TabNames.HistoryTab} component={HistoryStack} />
    <Tab.Screen name={TabNames.LeaderboardTab} component={LeaderboardStack} />
    <Tab.Screen name={TabNames.AccountTab} component={AccountStack} />
  </Tab.Navigator>
);

export default AuthorizedTab;
