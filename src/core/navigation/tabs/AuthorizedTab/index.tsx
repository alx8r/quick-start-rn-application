import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigatorScreenParams } from '@react-navigation/native';
import React, { FC } from 'react';
import { TabNames } from 'navigation/constants';
import { RenderTabButton, RenderTabIcons } from 'navigation/renders';
import { AccountStack, HomeStack, HomeStackType, AccountStackType } from 'navigation/stacks';
import { tabBarItemStyle } from 'navigation/styles';

export type TabType = {
  HomeTab: NavigatorScreenParams<HomeStackType>;
  AccountTab: NavigatorScreenParams<AccountStackType>;
};

const Tab = createBottomTabNavigator<TabType>();

const AuthorizedTab: FC = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBaroption: {},
      headerShown: false,
      tabBarShowLabel: false,
      tabBarItemStyle: { ...tabBarItemStyle },
      tabBarIcon: ({ focused }) => RenderTabIcons(route.name as TabNames, focused),
      tabBarButton: (props) => RenderTabButton(props),
    })}
  >
    <Tab.Screen name={TabNames.HomeTab} component={HomeStack} />
    <Tab.Screen name={TabNames.AccountTab} component={AccountStack} />
  </Tab.Navigator>
);

export default AuthorizedTab;
