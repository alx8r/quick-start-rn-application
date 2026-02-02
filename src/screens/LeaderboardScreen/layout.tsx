import React from 'react';
import { Text, View } from 'react-native';
import { LeaderboardItemType } from 'common/types';
import { LeaderboardTable } from 'modules';
import styles from './styles';

interface IProps {
  leaderboardItems: LeaderboardItemType[];
  isLoading: boolean;
}

const LeaderboardLayout: React.FC<IProps> = ({ leaderboardItems, isLoading }: IProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.leaderboardTableContainer}>
          {isLoading ? <Text>...loading</Text> : <LeaderboardTable items={leaderboardItems} />}
        </View>
      </View>
    </View>
  );
};

export default LeaderboardLayout;
