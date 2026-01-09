import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TabNames } from 'navigation/constants';
import {
  PlayStackType,
  AccountStackType,
  UnauthorizedStackType,
  LeaderboardStackType,
  HistoryStackType,
} from 'navigation/stacks';
import { AuthorizedTabType } from 'navigation/tabs';

export type UnauthorizedNativeStackType = NativeStackScreenProps<UnauthorizedStackType>;
export type UnauthorizedNavigationType = UnauthorizedNativeStackType['navigation'];
export type UnauthorizedRouteType = UnauthorizedNativeStackType['route'];

export type PlayTabType = CompositeScreenProps<
  BottomTabScreenProps<AuthorizedTabType, TabNames.PlayTab>,
  NativeStackScreenProps<PlayStackType>
>;
export type PlayTabNavigationType = PlayTabType['navigation'];
export type PlayTabRouteType = PlayTabType['route'];

export type AccountTabType = CompositeScreenProps<
  BottomTabScreenProps<AuthorizedTabType, TabNames.AccountTab>,
  NativeStackScreenProps<AccountStackType>
>;
export type AccountTabNavigationType = AccountTabType['navigation'];
export type AccountTabRouteType = AccountTabType['route'];

export type LeaderboardTabType = CompositeScreenProps<
  BottomTabScreenProps<AuthorizedTabType, TabNames.LeaderboardTab>,
  NativeStackScreenProps<LeaderboardStackType>
>;
export type LeaderboardTabNavigationType = LeaderboardTabType['navigation'];
export type LeaderboardTabRouteType = LeaderboardTabType['route'];

export type HistoryTabType = CompositeScreenProps<
  BottomTabScreenProps<AuthorizedTabType, TabNames.HistoryTab>,
  NativeStackScreenProps<HistoryStackType>
>;
export type HistoryTabNavigationType = HistoryTabType['navigation'];
export type HistoryTabRouteType = HistoryTabType['route'];
