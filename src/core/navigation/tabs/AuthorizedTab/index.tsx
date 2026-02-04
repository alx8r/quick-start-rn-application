import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigatorScreenParams } from '@react-navigation/native';
import React, { FC } from 'react';

import { useTranslation } from 'react-i18next';
import { useColorScheme } from 'react-native';
import { screenTitles, TabNamesEnum } from 'navigation/constants';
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

  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarStyle: tabBarStyle(ColorSchemeType),
        headerShown: false,
        headerStyle: tabBarHeaderStyle(ColorSchemeType),
        tabBarShowLabel: true,
        tabBarItemStyle: tabBarItemStyle,
        tabBarIcon: ({ focused }) =>
          renderTabIcons(route.name as TabNamesEnum, focused, ColorSchemeType),
        tabBarButton: (props) => renderTabButton(props),
      })}
    >
      <Tab.Screen
        name={TabNamesEnum.PlayTab}
        component={PlayStack}
        options={{
          ...defaultTabbarOptions(ColorSchemeType),
          tabBarLabel: screenTitles(t).playScreen,
        }}
      />
      <Tab.Screen
        name={TabNamesEnum.HistoryTab}
        component={HistoryStack}
        options={{
          ...defaultTabbarOptions(ColorSchemeType),
          tabBarLabel: screenTitles(t).historyScreen,
        }}
      />
      <Tab.Screen
        name={TabNamesEnum.LeaderboardTab}
        component={LeaderboardStack}
        options={{
          ...defaultTabbarOptions(ColorSchemeType),
          tabBarLabel: screenTitles(t).leaderboardScreen,
        }}
      />
      <Tab.Screen
        name={TabNamesEnum.AccountTab}
        component={AccountStack}
        options={{
          ...defaultTabbarOptions(ColorSchemeType),
          tabBarLabel: screenTitles(t).accountScreen,
        }}
      />
    </Tab.Navigator>
  );
};

export default AuthorizedTab;
