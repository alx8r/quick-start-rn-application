import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { FightIcon, ListIcon, TrophyIcon, UserIcon } from 'media';
import { TabNames } from 'navigation/constants';
import globalsStyles from 'styles/globals';
import { stackHeaderTitleStyle } from './styles';

const renderTabIcons = (name: TabNames, focused: boolean) => {
  switch (name) {
    case TabNames.PlayTab:
      return (
        <FightIcon fill={focused ? globalsStyles.colors.white : globalsStyles.colors.darkGray} />
      );
    case TabNames.HistoryTab:
      return (
        <ListIcon fill={focused ? globalsStyles.colors.white : globalsStyles.colors.darkGray} />
      );
    case TabNames.LeaderboardTab:
      return (
        <TrophyIcon fill={focused ? globalsStyles.colors.white : globalsStyles.colors.darkGray} />
      );
    case TabNames.AccountTab:
      return (
        <UserIcon fill={focused ? globalsStyles.colors.white : globalsStyles.colors.darkGray} />
      );
    default:
      return null;
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const renderTitle = (props: any) => (
  <View style={{ flex: 1, flexDirection: 'row' }}>
    <Text style={stackHeaderTitleStyle}>{props.children}</Text>
  </View>
);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const renderTabButton = (props: any) => <TouchableOpacity {...props} />;

export { renderTabIcons, renderTabButton, renderTitle };
