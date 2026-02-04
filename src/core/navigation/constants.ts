import { TFunction } from 'i18next';

export enum TabNamesEnum {
  PlayTab = 'PlayTab',
  AccountTab = 'AccountTab',
  HistoryTab = 'HistoryTab',
  LeaderboardTab = 'LeaderboardTab',
}

export enum ScreenTitlesEnum {
  SignInScreen = 'SignInScreen',
  PlayScreen = 'PlayScreen',
  AccountScreen = 'AccountScreen',
  HistoryScreen = 'HistoryScreen',
  LeaderboardScreen = 'LeaderboardScreen',
}

export const screenTitles = (t: TFunction<'translation', undefined>) => ({
  playScreen: t('tabs.play'),
  accountScreen: t('tabs.account'),
  historyScreen: t('tabs.history'),
  leaderboardScreen: t('tabs.leaderboard'),
});
