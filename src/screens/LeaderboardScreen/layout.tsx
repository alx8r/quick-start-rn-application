import React, { FC } from 'react';
import { View } from 'react-native';
import { LeaderboardType } from 'common/types';
import { LeaderboardTable } from 'modules';
import styles from './styles';

const LeaderboardLayout: FC = () => {
  const items: LeaderboardType[] = [
    {
      position: 1,
      username: 'alx8r',
      avatarUri: 'https://reactnative.dev/img/tiny_logo.png',
      score: 100,
    },
    {
      position: 2,
      username: 'alx19r',
      avatarUri: 'https://reactnative.dev/img/tiny_logo.png',
      score: 90,
    },
    {
      position: 3,
      username: 'alx8r19',
      avatarUri: 'https://reactnative.dev/img/tiny_logo.png',
      score: 80,
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.leaderboardTableContainer}>
          <LeaderboardTable items={items} />
        </View>
      </View>
    </View>
  );
};

export default LeaderboardLayout;
