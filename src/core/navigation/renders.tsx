import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { FightIcon, ListIcon, TrophyIcon, UserIcon } from 'media';
import { TabNames } from 'navigation/constants';
import globalStyles, { ColorSchemeType } from 'styles/globals';
import { stackHeaderTitleStyle } from './styles';

const renderTabIcons = (name: TabNames, focused: boolean, ColorSchemeType: ColorSchemeType) => {
  switch (name) {
    case TabNames.PlayTab:
      return (
        <FightIcon
          fill={
            focused
              ? globalStyles(ColorSchemeType).colors.primaryTabBarIcon
              : globalStyles(ColorSchemeType).colors.secondaryTabBarIcon
          }
        />
      );
    case TabNames.HistoryTab:
      return (
        <ListIcon
          fill={
            focused
              ? globalStyles(ColorSchemeType).colors.primaryTabBarIcon
              : globalStyles(ColorSchemeType).colors.secondaryTabBarIcon
          }
        />
      );
    case TabNames.LeaderboardTab:
      return (
        <TrophyIcon
          fill={
            focused
              ? globalStyles(ColorSchemeType).colors.primaryTabBarIcon
              : globalStyles(ColorSchemeType).colors.secondaryTabBarIcon
          }
        />
      );
    case TabNames.AccountTab:
      return (
        <UserIcon
          fill={
            focused
              ? globalStyles(ColorSchemeType).colors.primaryTabBarIcon
              : globalStyles(ColorSchemeType).colors.secondaryTabBarIcon
          }
        />
      );
    default:
      return null;
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const renderTitle = (props: any, ColorSchemeType: ColorSchemeType) => (
  <View style={{ flex: 1, flexDirection: 'row' }}>
    <Text style={stackHeaderTitleStyle(ColorSchemeType)}>{props.children}</Text>
  </View>
);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const renderTabButton = (props: any) => <TouchableOpacity {...props} />;

export { renderTabIcons, renderTabButton, renderTitle };
