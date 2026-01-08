import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  FightFillIcon,
  FightIcon,
  ListFillIcon,
  ListIcon,
  TrophyFillIcon,
  TrophyIcon,
  UserFillIcon,
  UserIcon,
} from 'media';
import { TabNames } from 'navigation/constants';
import { stackHeaderTitleStyle } from './styles';

const renderTabIcons = (name: TabNames, focused: boolean) => {
  switch (name) {
    case TabNames.HomeTab:
      return focused ? <FightFillIcon /> : <FightIcon />;
    case TabNames.AccountTab:
      return focused ? <ListFillIcon /> : <ListIcon />;
    case TabNames.HistoryTab:
      return focused ? <TrophyFillIcon /> : <TrophyIcon />;
    case TabNames.LeaderboardTab:
      return focused ? <UserFillIcon /> : <UserIcon />;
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
