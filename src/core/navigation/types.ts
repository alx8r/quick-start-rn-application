import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TabNames } from 'navigation/constants';
import { HomeStackType, AccountStackType, UnauthorizedStackType } from 'navigation/stacks';
import { AuthorizedTabType } from 'navigation/tabs';

export type UnauthorizedNativeStackType = NativeStackScreenProps<UnauthorizedStackType>;
export type UnauthorizedNavigationType = UnauthorizedNativeStackType['navigation'];
export type UnauthorizedRouteType = UnauthorizedNativeStackType['route'];

export type HomeTabType = CompositeScreenProps<
  BottomTabScreenProps<AuthorizedTabType, TabNames.HomeTab>,
  NativeStackScreenProps<HomeStackType>
>;
export type HomeTabNavigationType = HomeTabType['navigation'];
export type HomeTabRouteType = HomeTabType['route'];

export type AccountTabType = CompositeScreenProps<
  BottomTabScreenProps<AuthorizedTabType, TabNames.AccountTab>,
  NativeStackScreenProps<AccountStackType>
>;
export type ProfileTabNavigationType = AccountTabType['navigation'];
export type ProfileTabRouteType = AccountTabType['route'];
